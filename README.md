# KARDS 前线笔记

一个非官方 KARDS 粉丝站，使用 Markdown 写作、静态构建，托管在 GitHub Pages。

- 线上地址：<https://exp10re.github.io/ExpKARDS/>
- 文章源文件：`content/posts/*.md`
- 卡组数据：`decks.json`
- 卡组图：`assets/images/`
- 页面模板：`templates/`
- 生成结果：`index.html`、`posts/*.html`、`decks.html`、`decks/*.html`

## 卡组推荐

卡组数据在 `decks.json`，由本地写作台的「卡组」页面维护：

- 卡组名称、主国、盟国、打法、赛制、日期、适用版本、卡组作者、详情页 Slug
- 主国 / 盟国 / 打法从预设选择，Slug 会根据选择自动生成，也可以手动修改
- 适用版本例如「火山环带版本」，显示在卡片和详情页
- 卡组作者默认「无」，显示在卡片和详情页，卡组库可按作者筛选
- 卡组代码（首页和详情页都可复制）
- 卡组图（完整展示，不裁切）
- 首页简要介绍 + 详情页 Markdown/LaTeX 正文
- 关联多篇攻略文章，显示在详情页
- **Exp 精选** 标签：首页最多展示 3 套，按日期从新到旧，桌面端三列并排
- **直播卡组** 标签：卡片和详情页显示

生成结果：

```text
decks.html          卡组库（筛选、搜索、分批加载）
decks/<slug>.html   单套卡组详情
assets/images/thumbs/  首页和卡组库用的缩略图
```

卡组库支持按主国、盟国、打法、赛制、作者筛选，按名称/介绍搜索，只看精选或直播。首页卡组卡保留简介和卡组代码，点击进入详情页查看完整卡组图、详细正文和关联攻略。

## 友链

友链数据在 `friends.json`，由写作台的「友链」管理页面维护。构建后会生成独立的 `friends.html`，并在导航中显示。

当前友链：

- 日常博客：<https://exp10re.github.io/ExpBlogTest/>
- Bilibili · Exp10re：<https://space.bilibili.com/593013582>

B 站头像会从 B 站资料接口抓取，保存到 `assets/images/friends/`。

## 文章

文章 frontmatter 支持：

- `author`：作者，默认 `Exp10re`
- `weight`：推荐权重，数字越大越靠前

文章总览由构建生成：

```text
posts.html
```

按推荐权重、日期排序，支持分类/作者筛选、搜索和分批加载。文章详情、首页文章卡和总览都会显示作者。

## 首页开场

首页有一个约 2 秒的「前线档案」开场，相关文件：

```text
assets/intro.js
templates/index.html
```

每个会话只播放一次，可跳过；加 `?intro=1` 可以强制重播。系统开启「减少动态效果」时会自动跳过。

## 说明

- 非官方粉丝站，与 1939 Games 无关。
- KARDS 及相关素材版权归其所有者。
- 不要直接编辑生成的 `index.html`、`posts/*.html`、`decks/*.html` 和 `friends.html`。
