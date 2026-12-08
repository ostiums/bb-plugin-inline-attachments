import { CommandManager, type Editor, type Range } from "@tiptap/core";
import { TextSelection, type Transaction } from "@tiptap/pm/state";
import type { Transform } from "@tiptap/pm/transform";
import type { ComposerAttachment } from "@get-bb/plugin-sdk/app";
import { recordAttachmentHistory } from "./attachment-history";
import {
  hasWhitespaceAtInlineEdge,
  parsePromptEditorMentionAttrs,
} from "./prompt-editor-serialization";

export function insertPendingPastedAttachments(
  editor: Editor,
  tr: Transaction,
  range: number | Range,
  names: ReadonlyMap<string, string>,
): void {
  new CommandManager({ editor })
    .createChain(tr, true)
    .insertContentAt(
      range,
      Array.from(names, ([id, name]) => ({
        type: "mention",
        attrs: { id, serializedText: name },
      })),
    )
    .run();
  const { $head } = tr.selection;
  if (
    $head.nodeAfter?.isText &&
    hasWhitespaceAtInlineEdge($head.nodeAfter, "start")
  ) {
    tr.setSelection(TextSelection.create(tr.doc, $head.pos + 1));
  }
}

export function resolvePastedAttachmentMentions(
  tr: Transform,
  names: ReadonlyMap<string, string>,
  attachments: readonly ComposerAttachment[],
): void {
  const uploads = new Map(attachments.map((item) => [item.name, item]));
  tr.doc.descendants((node, pos) => {
    if (node.type.name !== "mention" || node.attrs.mention !== null) return;
    const id = node.attrs.id;
    if (typeof id !== "string") return;
    const name = names.get(id);
    if (name === undefined) return;
    const currentPos = tr.mapping.map(pos);
    const uploaded = uploads.get(name);
    if (!uploaded) {
      tr.delete(currentPos, currentPos + node.nodeSize);
      return;
    }
    const mention = node.type.create({
      ...node.attrs,
      mention: {
        kind: "attachment",
        label: uploaded.name,
        path: uploaded.path,
      },
      serializedText: `@${uploaded.name}`,
    });
    const end = currentPos + node.nodeSize;
    const before = tr.doc.resolve(currentPos).nodeBefore;
    const after = tr.doc.resolve(end).nodeAfter;
    const space = node.type.schema.text(" ");
    tr.replaceWith(currentPos, end, [
      ...(before && !hasWhitespaceAtInlineEdge(before, "end") ? [space] : []),
      mention,
      ...(!hasWhitespaceAtInlineEdge(after, "start") ? [space] : []),
    ]);
  });
}

export function removeAttachmentMentions(
  editor: Editor,
  historyId: string,
  path: string,
): void {
  const tr = editor.state.tr;
  editor.state.doc.descendants((node, pos) => {
    if (node.type.name !== "mention") return;
    const mention = parsePromptEditorMentionAttrs(node.attrs)?.mention;
    if (mention?.kind !== "attachment" || mention.path !== path) return;
    const currentPos = tr.mapping.map(pos);
    tr.delete(currentPos, currentPos + node.nodeSize);
  });
  recordAttachmentHistory(editor.view, historyId, false, tr);
}
