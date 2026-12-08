# Inline Attachments

Inline Attachments puts a clickable file link where you paste a screenshot or long text in BB. The link stays in the same spot after you send the message.

![A BB draft with layout.png and Pasted text.txt linked inside a sentence](screenshots/composer.jpg)

## Install

Install version 0.1.0 from GitHub. It requires BB 0.51.0 or later and Plugin SDK 0.6.216 or later.

```sh
bb plugin install 'git:https://github.com/ostiums/bb-plugin-inline-attachments.git@v0.1.0'
```

Select Inline Attachments as your message editor.

```sh
bb settings ui set composer.provider inline-attachments/composer
```

## Edit a long paste

BB attaches long pastes as `Pasted text.txt`. Press Undo once to bring the full text back into the editor.

![The original render log back in the BB editor after Undo](screenshots/undo-long-paste.jpg)

## Build from source

Run these commands from the plugin directory.

```sh
npm ci
npm run typecheck
bb plugin build
```

The plugin is based on the [BB Composer](https://github.com/get-bb/bb/tree/4a18c2aa/plugins/composer) and includes components from the BB plugin registry. See the [MIT license](LICENSE).
