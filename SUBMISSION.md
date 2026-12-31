# 《Granite & Frost》提交说明与自查清单

任务：make.fun「Make the best curling game」
https://make.fun/bounty/best-curling-game-20261228-2125
奖金 $100 / 50 个名额；截止 **2027-01-05 05:25（Asia/Shanghai）**
（官方页面：2027-01-04 21:25 UTC）。每人每天最多提交 10 次、总共 20 次，
截止前最后一次为最终作品。

## 作品简介（提交时可直接用作说明）

Granite & Frost 是一款完整、原创的冰壶比赛游戏，桌面浏览器打开
`game/index.html` 即可离线游玩：单文件、零外部依赖、零网络请求，
键盘+鼠标操作。俯视冰道与大本营、鼠标瞄准带弧线落点预览、按住蓄力
松开出手、Q/E 设旋转、滑行中扫冰（刷子动画+扫冰痕迹）、真实碰撞物理、
合成音效；规则完整（每局双方各 8 壶、hog line / back line 规则、计分、
后手 hammer、空白局保留后手），可选 2/4/6/8 局、三档 AI 对手、双人轮流，
HUD 显示比分、局数、后手与剩余壶数。

## 逐项自查（对官方任务页与完整要求，2026-12-31 核对）

| 官方要求 | 状态 | 说明 |
|---|---|---|
| 完整原创冰壶游戏，桌面浏览器静态文件离线运行、无网络请求、键盘+鼠标 | ✅ 已备齐 | `game/index.html` 单文件 34KB，无任何外部引用（已 grep 核对无 http/src/href 外链） |
| 截图须展示：俯视冰道与大本营、双方冰壶、扫冰痕迹、局数、后手、比分 | ✅ 已备齐 | 4 张截图逐张检查通过，见下 |
| `screenshots/` 下 3–4 张真实渲染截图（PNG/JPEG，每张 ≤256KiB，最多 4 张，目录内只能放图片） | ✅ 已备齐 | `01-aim.png` 242,626B / `02-action.png` 250,115B / `03-house.png` 250,240B / `04-final.png` 246,006B，均 < 262,144B；原说明 README 已删除 |
| 根目录 `main.ts`（Node 22） | ✅ 已备齐并实测 | 已按工具包约定改造：复制 `game/`、`screenshots/` 到输出目录并用 vendor 库写 `dossier.json`；本机 Node v24 实测 `MAKEFUN_OUTPUT_DIR=out node main.ts` 成功生成 dossier |
| `vendor/makefun-game.ts` 从官方工具包原样复制、逐字节一致，且 main.ts 须 import 它写 dossier | ✅ 已备齐 | 官方工具包 https://make.fun/c/best-curling-game-20261228-2125/kit 下载审计后原样复制；sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`，与工具包 `kit.json` 记录一致；main.ts 已 import `buildDossier` |
| OSI 批准许可证 | ✅ 已备齐 | 根目录 `LICENSE` 为 MIT 全文 |
| 公开 GitHub 仓库（自己账号、竞赛开始后创建），提交 repo_url + 完整 commit_sha | ❌ 缺（见下「只剩两步」） | 账号恢复后建仓推送，仓库创建时间须在竞赛开启（2026-12-28 21:25 UTC）之后——恢复后新建即满足 |
| AI 代理会话记录 transcript（bundle，必填） | ⚠️ 提交时处理 | 用工具包 CLI `node cli/makefun.mjs bundle` 打包构建本作品的会话（含子代理会话）；只交与任务相关的会话，个人细节按官方说明用 `--redact` 脱敏；提交前须与用户确认公开范围 |
| 钱包签名（entry_signature，收款钱包签名） | ❌ 缺（见下「只剩两步」） | 由用户本人用 Phantom 操作，签名后 10 分钟内提交 |
| Node.js 22.18+ 与桌面浏览器（前置条件） | ✅ | 本机 Node v24.22.1；游戏为标准 Canvas，桌面 Chrome 可直接打开 |

## 截图说明（真实性）

4 张截图为游戏自身代码的真实渲染：用游戏内置摆拍场景
（`?scene=aim|action|house|final`）运行 `game/index.html` 的 Canvas 绘制
代码渲染冰道画面，页眉/HUD/控制条按游戏自身状态值（比分、局数、后手、
提示语、蓄力、旋转）合成。未使用任何生成图或示意图。
内容覆盖：01 瞄准弧线预览+双方冰壶；02 扫冰刷子+扫冰痕迹；
03 末局大本营混战+「Red lying 2!」；04 比赛结果横幅。
每张均含局数、后手、比分 HUD。

## 只剩两步

1. **GitHub 账号恢复**：申诉工单 #5239883（w1938053742-ops）与
   #5239892（PTAU75）等待人工审核中。恢复后：先换新密码 → 新建公开仓库
   → 推送本目录全部文件 → 取得 commit_sha。不新建账号绕封，
   ptau7 不用于提交。
2. **用户本人钱包签名**：提交时用 Phantom 钱包签名批准（免费），
   恢复短语只由用户本人保管，绝不索要或记录。

两步完成后即可在截止（2027-01-05 05:25 Asia/Shanghai）前提交：
repo_url + commit_sha + transcript bundle + 钱包签名。
