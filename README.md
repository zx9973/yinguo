<div align="center">

# 🎬 银果微电影平台

> 给长辈拍一部属于自己的小电影 🍊

![状态](https://img.shields.io/badge/状态-开发中-FF9F43?style=for-the-badge&logo=github)
![协作](https://img.shields.io/badge/协作-7%20人-07C160?style=for-the-badge)
![平台](https://img.shields.io/badge/平台-微信小程序-07C160?style=for-the-badge&logo=wechat&logoColor=white)
![仓库](https://img.shields.io/badge/仓库-私有-9CA3AF?style=for-the-badge&logo=lock&logoColor=white)

**用户端给老人用**：字大、按钮大、能朗读　·　**运营端给团队用**：侧边栏表格，一眼看数据

**👑 双负责人**：[@yjllovegjj-afk](https://github.com/yjllovegjj-afk)（仓库 Owner）　·　[@vzyuelei-dotcom](https://github.com/vzyuelei-dotcom)（联合负责人）

</div>

---

## 🗺️ 一图看懂

```mermaid
flowchart TB
    START(["🍊 42 个设计视图"]) --> SPLIT{"按功能分组"}
    SPLIT -->|"用户端 · 5 人"| USER["📱 手机端<br/>字大 · 按钮大 · 能朗读"]
    SPLIT -->|"运营端 · 1 人"| ADMIN["🖥️ 后台端<br/>侧边栏 · 表格"]

    USER --> A["🎞️ 银果剧场<br/>pages/index"]
    USER --> B["🎥 拍电影<br/>pages/create"]
    USER --> C["📚 作品与资产<br/>pages/works"]
    USER --> D["👤 个人与家族<br/>pages/mine"]
    USER --> E["🎈 生活与社交<br/>pages/service"]
    ADMIN --> F["📊 运营后台<br/>pages/boss"]

    A --> MERGE(["🧑‍💻 双负责人审核<br/>集成到 main"])
    B --> MERGE
    C --> MERGE
    D --> MERGE
    E --> MERGE
    F --> MERGE
```

> 💡 **一句话记住**：42 个画面切成 6 个模块，一人守一个文件夹；两位负责人共同把关集成。

---

## 📌 项目速览

| 项目 | 内容 |
| --- | --- |
| 🧩 工程 | `miniprogram/`，微信小程序原生代码 |
| 🎨 设计稿 | [结稿最终版原型](docs/设计稿/银果微电影平台-结稿最终版.html)（42 个视图，归为 6 个模块） |
| 🔄 协作方式 | 成员 Fork 私有副本 → 提交 4 个页面文件 → 发 PR → 双负责人审核合并 |
| 📦 交付单位 | 一人一个模块文件夹，只交 `.js` / `.json` / `.wxml` / `.wxss` 四个文件 |
| 🔐 提交权限 | 成员只能推自己的 fork；`main` 由两位负责人共同维护；邀请成员/改仓库设置只有 Owner 能做 |
| 👑 负责人 | [@yjllovegjj-afk](https://github.com/yjllovegjj-afk)（Owner）· [@vzyuelei-dotcom](https://github.com/vzyuelei-dotcom)（联合负责人，已邀请待接受） |

---

## 🧱 仓库边界：三个仓库各管各的，绝不串线

本项目有 3 个独立私有仓库，**互不 fork、互不自动同步**：

| 仓库 | 用途 | 谁能提交 | 参与同步吗 |
| --- | --- | --- | --- |
| `yinguo-app` | 团队主仓库（协作基线） | 成员 Fork → PR，双负责人合并 | ✅ 与 `yinguo` 互相同步 |
| `yinguo` | 团队镜像仓库 | 成员 Fork → PR，双负责人合并 | ✅ 与 `yinguo-app` 互相同步 |
| `yinguo-solo` | 🚫 **独立仓库，与团队完全隔离** | 仅 Owner 一人，无成员协作者 | ❌ **从不参与同步** |

> 🔒 **隔离红线（成员上传的内容绝不能进 solo）**
> 1. 六位成员**没有被邀请进 `yinguo-solo`**，且永不再邀请——他们在 solo 里没有任何权限，看不到、推不上。
> 2. 成员后续在 `yinguo-app` / `yinguo` 上传的任何内容（提交、PR、分支），**只在这两个仓库之间同步，绝不写入 `yinguo-solo`**。
> 3. `yinguo-solo` 没有 webhook、没有 submodule、不 fork 任何仓库，没有任何自动同步通道。
> 4. 负责人做同步时，操作范围**仅限 `yinguo-app` 与 `yinguo` 两个仓库**，任何情况下都不要碰 `yinguo-solo`。

## 🛡️ 四道防线：成员碰不到公共文件

```mermaid
flowchart LR
    L1["🔒 物理层<br/>工作包隔离"] --> L2["🤖 AI 层<br/>提示词写死"] --> L3["📥 交付层<br/>只收自己文件夹"] --> L4["🔑 最终层<br/>仓库权限"]
```

1. **🔒 工作包隔离（物理层）**：公共文件不在他电脑上。
2. **🤖 提示词写死（AI 层）**：规定的只有那 4 个文件，AI 要改公共文件会停下来问你。
3. **📥 只收自己文件夹（交付层）**：收活只收 `pages/某模块/` 一个文件夹，混进公共文件当场退回。
4. **🔑 仓库权限（最终层）**：成员没有本仓库的写权限，只能在自己的 fork 里提交并提 PR；只有负责人能合并到 `main`。

> ⚠️ 公共文件指 `app.json`、`app.wxss`、`project.config.json`、`data/`，全部由负责人独占维护。成员在 PR 里一旦碰到这些文件，直接退回。

---

## 🔄 PR 协作流程

```mermaid
flowchart LR
    A["👥 负责人邀请<br/>只读协作者"] --> B["🍴 成员 Fork<br/>私有副本"]
    B --> C["🌿 切到 feature/模块<br/>生成并提交 4 个文件"]
    C --> D["⬆️ push 到<br/>自己的 fork"]
    D --> E["📨 发起 PR<br/>到 main"]
    E --> F{"🔍 负责人审核<br/>Files changed"}
    F -- "只有本模块 4 个文件 ✅" --> G["🎯 Squash and merge"]
    F -- "含公共文件 ❌" --> H["↩️ 退回修改"]
    H --> C
    G --> I["📝 负责人在 main<br/>注册 app.json"]
    I --> J["🎉 提交并通知成员"]
```

| 步骤 | 谁做 | 关键动作 |
| --- | --- | --- |
| 1️⃣ | 负责人 | 把成员加为仓库**只读协作者**，成员在网页点 **Fork** 得到私有副本 |
| 2️⃣ | 成员 | 在自己的 fork 切到 `feature/<模块>`，只提交 `miniprogram/pages/<模块>/` 下 4 个文件，push 到自己 fork |
| 3️⃣ | 成员 | 点 **Compare & pull request**：base 选本仓库 `main`，compare 选自己 fork 的 `feature/<模块>`，按模板填写 |
| 4️⃣ | 负责人 | 查看 **Files changed**，确认只有该模块 4 个文件、没碰公共文件，再点 **Merge pull request**（建议 Squash and merge） |
| 5️⃣ | 负责人 | 合并后在 `main` 注册 `app.json` 的 `pages` 和 `tabBar`，再提交一次 |

> 💬 免费版私有仓库无法开启强制审批，但 fork 让成员没有主仓库写权限，技术上只有负责人能合并。

---

## 👥 6 个模块 · 6 条分支

| 板块 | GitHub 账号 | 模块 | 分支 | 交付目录 |
| --- | --- | --- | --- | --- |
| 🅰️ A | [@grhc725](https://github.com/grhc725) | 🎞️ 银果剧场（首页 / 全部影片 / 搜电影 + 4 个快捷入口按钮） | `feature/index` | `miniprogram/pages/index/` |
| 🅱️ B | [@zx9973](https://github.com/zx9973) | 🎥 拍电影（选照片 / 说故事 / 开拍 / 生成中 / 成片发布） | `feature/create` | `miniprogram/pages/create/` |
| 🅲 C | [@Freya-fzy](https://github.com/Freya-fzy) | 📚 作品与资产（作品 / **我的收藏** / 剧本 / 我的书 / 老照片修复） | `feature/works` | `miniprogram/pages/works/` |
| 🅳 D | [@ACAJFSSQ99](https://github.com/ACAJFSSQ99) | 👤 个人与家族（我的 / 设置 / 资料 / 家族 / 健康提醒 / **亲情代付·用户端发起**） | `feature/mine` | `miniprogram/pages/mine/` |
| 🅴 E | [@wander-yun](https://github.com/wander-yun) | 🎈 生活与社交（课堂 / 戏曲收音机 / 更多 / 朋友 / 消息 / 聊天 / 动态） | `feature/service` | `miniprogram/pages/service/` |
| 🅵 F | [@zhong-ci](https://github.com/zhong-ci) | 📊 运营后台（大盘 / 审阅 / 推荐位 / 广告 / 创作者 / **亲情代付订单·后台汇总**） | `feature/boss` | `miniprogram/pages/boss/` |

> 🔒 **零交叉原则**：每个画面只归一人，名字相近的已拆开——
> - **收藏只归 C**：设计稿里"我的收藏"是作品页的分类切换（我的作品 / 我的收藏），剧场页的❤️按钮只做跳转，A 不做收藏页。
> - **亲情代付拆两页**：D 做用户端"发起代付"（选商品 + 选家人），F 做后台"订单汇总表"（对账用），同名不同页，各做各的。
> - **首页 4 个快捷入口**：A 只放"家族/健康/课堂/戏曲"4 个按钮，点进去的落地页分别归 D（家族、健康）和 E（课堂、戏曲）。
>
> 👑 **两位负责人**：[@yjllovegjj-afk](https://github.com/yjllovegjj-afk) 是仓库 Owner，负责邀请成员、仓库设置、最终集成；[@vzyuelei-dotcom](https://github.com/vzyuelei-dotcom) 是联合负责人，一起审核 PR、合并代码、检查集成。两人共同把关，任何一人审核通过即可合并。
>
> ✅ A~F 六位已全部邀请为仓库协作者，接受邀请后即可 Fork 并发 PR（zx9973、Freya-fzy 已接受 `yinguo` 仓库邀请）。
>
> ⚠️ 免费私有仓库无法开启「强制审批」分支保护，且 API 只能授予 `push` 权限（成员技术上有主仓库写权限）。**纪律约束**：成员只在自己的 fork 里提交、只发 PR，绝不直接 push 到主仓库；合并前由负责人逐条核对 Files changed。

认领与分工见 [7人任务分配确认表](手册/7人任务分配确认表.html)。

---

## 📂 仓库结构

```text
yinguo-app/
├── miniprogram/             # 小程序工程
│   ├── app.js / app.json / app.wxss   # 🔒 公共文件，仅负责人可改
│   ├── data/                # 🔒 公共数据，仅负责人可改
│   └── pages/               # 📦 6 个模块文件夹，成员各交各的
├── docs/
│   ├── 设计稿/              # 🎨 结稿最终版原型
│   └── 功能清单/
├── 手册/                    # 📚 7 人协作手册
├── .github/
│   └── PULL_REQUEST_TEMPLATE.md   # 📨 PR 自查清单
└── README.md                # 📖 本页
```

---

## 📚 文档索引

| 文档 | 给谁看 | 内容 |
| --- | --- | --- |
| 🎤 [团队讲解手册](手册/团队讲解手册.html) | 成员讲解 | 一页讲清项目全貌、分工、五步操作、纪律与 FAQ，可投屏 |
| 🧭 [Fork+PR协作手册](手册/Fork+PR协作手册.html) | 全员 | Fork、PR、权限与合并的整体口径 |
| 🙋 [成员PR操作卡](手册/成员PR操作卡.html) | 成员 A–F | 从 Fork 到发 PR 的逐步操作 |
| 🩹 [D板块fork修正说明](手册/D板块fork修正说明.html) | D / 负责人 | D 的 Fork 父仓库错配：原因、两条修正路径与审核口径 |
| 🔒 [成员上传核对表](手册/成员上传核对表.html) | 负责人 | 每个 PR 合并前核对 6 项，防传错文件/路径/分支，含退回话术 |
| ✅ [全流程实战演示·成员A](手册/全流程实战演示-成员A.html) | 全员 | 真实跑通的一次完整链路，含提交号、PR、审核与合并记录，可作范本 |
| 🧑‍💼 [负责人PR操作卡](手册/负责人PR操作卡.html) | 负责人 | 邀请成员、审核合并、注册页面的逐步操作 |
| 🌿 [分支使用说明](手册/分支使用说明.html) | 负责人 | 审核 PR、合并后注册页面 |
| 📖 [负责人操作手册](手册/负责人操作手册.html) | 负责人 | 边界、四道锁、每晚收放注册查推 |
| 📋 [7人任务分配确认表](手册/7人任务分配确认表.html) | 全员 | 模块划分、认领表、共用提示词 |
| 📣 [任务发布模板包](手册/任务发布模板包.html) | 负责人 | 私聊话术与任务卡模板 |
| 🗓️ [技术部7人作战排期表](手册/技术部7人作战排期表.html) | 全员 | 排期与每晚固定流程 |
| 🧰 [从设计稿到小程序上线](手册/miniprogram-team-sop.html) | 全员 | 全链路 SOP 与验收清单 |

---

<div align="center">

🧊 **设计稿已冻结**：`docs/设计稿/银果微电影平台-结稿最终版.html`，改动走申请。

make it small, make it warm 🍊

</div>
