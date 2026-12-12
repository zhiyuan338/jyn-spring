# 琴春 Jyn Spring 定型文生成器

[打开生成器](https://zhiyuan338.github.io/jyn-spring/)

从原文或 40 篇反串范例开始，点击蓝色文字自定义内容，复制四段文案或导出图片。内容纯属玩梗。

「改写当前文案」和「自定义主题」均可生成带固定模板的提示词。由你选择是否粘贴到其他聊天软件，页面不会自动调用 AI 服务。

模板、经典范例与提示词在 `docs/text.js`，其他反串预设在 `docs/presets.js`。

## 本地运行

无需构建。可用以下命令在本机预览，然后打开 [本地页面](http://127.0.0.1:8000/)。

```sh
uv run --no-project python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

运行 `node test.mjs` 检查生成逻辑。

## 自动部署

每次推送到 `main`，[GitHub Actions](.github/workflows/pages.yml) 会先运行测试，通过后再将 `docs/` 发布到 GitHub Pages。也可以在 Actions 页面选择 `main` 手动运行。
