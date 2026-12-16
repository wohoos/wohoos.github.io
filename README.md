# wohoos

个人主页 —— 纯静态 HTML/CSS/JS，无框架、无外部依赖，双击 `index.html` 就能本地预览。

## 当前结构

- **首页 `index.html`**：全屏可达鸭插画背景 + 大号 `wohoos` + 「贴文栏 ↓」；向下滚动是贴文栏（目前为空，只有一句占位提示）
- **贴文详情页模板 `posts/template.html`**：同一张背景 + 半透明毛玻璃卡片，**以后每写一篇贴文就复制这份模板**
- **背景**：用户提供的 PTCG 可达鸭 AR 卡牌插画，去掉卡框/卡名/HP/招式/信息栏，只留插画；3× 高清修复后横向拓展为 2560×1440 宽屏背景
- **隐私**：页面不含个人信息，只有 GitHub 名称 `wohoos`

## 目录结构

```
wohoos.github.io/
├── index.html            首页（可达鸭背景 + 大号 wohoos + 贴文栏）
├── style.css             全部样式（含 Landing、贴文栏、贴文详情页毛玻璃卡片）
├── script.js             旧博客脚本（当前页面未引用）
├── 404.html              旧 404 页
├── assets/
│   ├── psyduck-art-hd.png  可达鸭插画高清版（2295×1734，去掉文字后的纯插画）
│   ├── psyduck-bg.jpg      宽屏背景（2560×1440，横向拓展）
│   ├── pikachu.png         皮卡丘官方图（favicon）
│   └── doraemon.png        哆啦A梦官方图（404 页）
└── posts/
    └── template.html       贴文详情页模板（毛玻璃卡片样式）
```

## 以后怎么写一篇新贴文

1. 复制 `posts/template.html`，改名为比如 `posts/2026-12-20-first.html`。
2. 打开新文件，改 `<title>`、`.meta` 里的标签/日期、`<h1>` 标题，以及正文部分（注释里标了起止位置）。
3. 在 `index.html` 的贴文栏里，把注释掉的那段 `<a class="feed-item" href="posts/...">` 解开，改成标题和摘要。
4. 保存 / push 即可。详情页自动沿用同一张可达鸭背景 + 毛玻璃卡片。

## 图片来源

可达鸭插画来自用户提供的 PTCG 卡牌图 `hk00009041.png`（繁体中文版 可達鴨 AR，Illus. Whisker，175/165 AR）。插画版权：©2023 Pokémon/Nintendo/Creatures/GAME FREAK，仅个人非商业使用，页脚已标注。

## 已上线

- 网站：**https://wohoos.github.io**
- 仓库：**https://github.com/wohoos/wohoos.github.io**（`main` 分支根目录，GitHub Pages 自动构建）
- 本机 Git 已配好 SSH（`~/.ssh/config` 走 `ssh.github.com:443`，仓库已添加 SSH deploy key），改完文件后：
  ```
  git add -A
  git commit -m "说明"
  git push
  ```
  等 1–2 分钟自动生效。
