# Inline Attachments

Inline Attachments shows pasted screenshots and long text where you paste them in BB messages.

## Install

Install **Inline Attachments** from BB Community, or install the first release directly.

```sh
bb plugin install 'git:https://github.com/ostiums/bb-plugin-inline-attachments.git@v0.1.0'
```

In the BB CLI, select it as your message editor.

```sh
bb settings ui set composer.provider inline-attachments/composer
```

Use BB 0.51.0 or later with Plugin SDK 0.6.216 or later.

## Paste an attachment

Put the cursor where you want the attachment reference and paste a screenshot or a long block of plain text. BB keeps the reference at that position in the draft and in the sent message. Undo a long text paste once to put the full text in the draft for editing.

## Build from source

Run these commands from the plugin directory with npm and the BB CLI available.

```sh
npm ci
npm run typecheck
bb plugin build
```

The plugin is based on the [BB Composer](https://github.com/get-bb/bb/tree/4a18c2aa/plugins/composer) and includes components from the BB plugin registry. See the [MIT license](LICENSE).
