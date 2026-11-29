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

- 卡组名称、主国、盟国、打法、赛制、日期、详情页 Slug
- 主国 / 盟国 / 打法从预设选择，Slug 会根据选择自动生成，也可以手动修改
- 卡组代码（首页和详情页都可复制）
- 卡组图（完整展示，不裁切）
- 首页简要介绍 + 详情页 Markdown/LaTeX 正文
- 关联多篇攻略文章，显示在详情页
- **Exp 精选** 标签：首页最多展示 5 套，按日期从新到旧
- **直播卡组** 标签：卡片和详情页显示

生成结果：

```text
decks.html          卡组库（筛选、搜索、分批加载）
decks/<slug>.html   单套卡组详情
assets/images/thumbs/  首页和卡组库用的缩略图
```

卡组库支持按主国、盟国、打法、赛制筛选，按名称/介绍搜索，只看精选或直播。首页卡组卡保留简介和卡组代码，点击进入详情页查看完整卡组图、详细正文和关联攻略。

## 友链

友链数据在 `friends.json`，由写作台的「友链」管理页面维护。构建后会生成独立的 `friends.html`，并在导航中显示。

当前友链：

- 日常博客：<https://exp10re.github.io/ExpBlogTest/>
- Bilibili · Exp10re：<https://space.bilibili.com/593013582>

B 站头像会从 B 站资料接口抓取，保存到 `assets/images/friends/`。

## 说明

- 非官方粉丝站，与 1939 Games 无关。
- KARDS 及相关素材版权归其所有者。
- 不要直接编辑生成的 `index.html`、`posts/*.html`、`decks/*.html` 和 `friends.html`。
