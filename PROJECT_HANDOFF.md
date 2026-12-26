# 《当医生的一天，你能忍住不发疯吗？》项目交接档案（PROJECT_HANDOFF.md）

> 新开对话时，直接把本文件夹设为工作区，并让 AI **先完整阅读本文件**，即可 100% 恢复项目上下文、视觉规范与协作默契。

## 1. 项目概览与线上地址
- **当前定位**：公益、免费、无广告的**「医学风味轻度搞笑医院生存游戏」**（面向医学本科生/研究生与规培生，联合制作：`香草哈基米（B站） × 哈基米（Gemini）`）
  - 娱乐、情绪共鸣和社交传播为第一目标；医学/法律知识作为彩蛋式吐槽与复盘解析，不主打严肃卖课/刷题。
- **当前版本**：主站 **V2.8** + **《疯狂急诊室 · 回合制肉鸽》V2.8**（`crazy-er-pixel.html`）
  - 旧版 46 卡 `crazy-er.html` 已收口为 **1 KB 自动跳转页**（无感跳转至 `crazy-er-pixel.html`，防止历史链接 404）。
- **线上正式地址**：`https://doctor-game.pages.dev/`（Cloudflare Pages 自动绑定 GitHub 同步）
- **GitHub 仓库**：`https://github.com/hachimi041/doctor-game`（`main` 分支根目录）
- **反馈邮箱**：`xiangcaohachimi@foxmail.com`（注意拼写是 `hachimi` 不是 `hakimi`！）
- **B站主页**：`香草哈基米`

## 2. 本地目录结构与实时版本号
路径：`C:\Users\宁拙\.gemini\antigravity\scratch\doctor-game\`
- `index.html` — 主站（单页 Hash 路由：`#splash`, `#menu`, `#hub`, `#review/:id`, `#comments`, `#finale`, `#cards`, `#scripts`, `#relax`, `#share=...`, `#sharez=...`）
  - `#splash`：圆形哈基米紫环头像 + `✦` 角标 + 精简主 CTA `开始值班` / 次按钮 `更多玩法 ›`
  - `#menu`：顶部紧凑 `疯狂急诊室 · 续玩 ›` 横条（评级/结局/星币），主体展示 `医学人文主线 / 夜班一命 / 结局图鉴 / 个人档案 / 吐槽墙 / 关卡投稿`；底部折叠 `更多小工具`（`记忆卡 / 嘴替话术 / 歇会儿`）
  - `#hub`：承接 `今日值班一题` 胶囊 + 6 大关卡 + 夜班一命 + 投稿
- `style.css?v=2.3.0` — 60-30-10 清爽小程序风格样式表（净底 `#f5f5f3` + 白卡 `#ffffff` + 墨绿 `#0f4c43` + 红章 `#c93b2b` + 等宽数字；`.changelog-list` 限高 `210px` 框内滚动）
- `crazy-er-pixel.html` — **主推核心玩法「疯狂急诊室」(V2.8)**（完全隔离，**不写 Supabase**）
  - **清爽 60-30-10 小程序壳 + 内嵌圆角像素小剧场**：顶栏 `44px`（左 `‹ 大厅` / 对局中 `‹ 退出` 确认弹窗回选难度；中 `✦ 星币` / 可点击 `1-3 · 急诊 ▾` 路线弹窗；右线性 SVG 喇叭）；局内单行精简信息带 + 底部 `羁绊 ▾` 弹窗
  - **Gemini（哈基米）搭档头像融入**：直接复用 `hakimi-yay.jpg` / `hakimi-panic.jpg` / `hakimi-phew.jpg`（含 `onerror` 回退像素形象），分布在选难度首页（`44px`）、局内题卡右上（`28px` 随心态/提示切换）和结算搭档评语条（`40px`）
  - **5 战 3 整备 + 自愿第 2 大层加班 + 急诊黄金奖励窗**：`x-1` 接诊 → `x-2` 强化 → `x-3` ★1/2/3 星挑 → `x-4` 急诊/接诊 → `x-5` 商店 → `x-6` ★2/3 星挑 → `x-7` 休整二选一 → `x-8` Boss（波浪抽题 Act 1 `1→2→3` / Act 2 `2→3→1`）；急诊节点 `8s` 非强制黄金窗口（`+6¥`）
  - **存档键**：`crazy_er_pixel_save_v1`（`recentIds` 上限 `60` + `seenCounts` + `bestGrade` + 兼容旧存档）
- `crazy-er-pixel-data.js?v=2.7.0` — **94 张** 3 档卡片（`tier: 1` 30 张 / `tier: 2` 40 张 / `tier: 3` 24 张，`boss` 外观仅限 `tier: 3`）、`STAR_TIERS`、3 流派、18 能力卡、6 节点策略树、2 Boss、7 商店道具、星屑拿铁与 6 结局
- `er-poster.js?v=1.3.0` — 720×1080 原生 Canvas 战报分享图（支持 `S+/S/A/B/C` 评级与 `最佳/次优/错误` 指标）
- `crazy-er.html` — 1 KB 自动跳转页（重定向至 `crazy-er-pixel.html`，防旧链接 404）
- `game-data.js?v=7.3` — 主线 6 大关卡共 14 道临床两难陷阱题
- `endings.js?v=2.0.1` — 主站 10 个结局/成就图鉴（存档 `doctor_game_profile_v7`）
- `poster.js?v=2.1.1` — 主站「值班精神状态诊断书」720×1080 原生 Canvas 分享卡
- `starter-decks.js?v=1.1.0` — 内置记忆卡样板（用药避坑 8 张 + 临床技能 8 张）
- `prompts.js?v=1.2.1` — BYO-AI 防幻觉制卡 Prompt + 容错 JSON 导入校验器 + `#sharez=` 压缩分享链接
- `srs.js?v=1.2.1` — 纯前端艾宾浩斯三档复习引擎（存档 `doctor_game_srs_v1`）
- `relax.js?v=2.0.0` — 休闲解压（电子木鱼 + 30 颗捏泡泡纸 + 奶蛙真图互动）
- 图片资源：`hakimi-yay.jpg` / `hakimi-panic.jpg` / `hakimi-phew.jpg`（角色参考 `ZipZipPipe`，AI重绘）、`naiwa-idle.jpg` / `naiwa-laugh.jpg` / `naiwa-sit.jpg`（非盈利二创展示）、`qr-code.png`
- 备用/历史文件（未在像素版引用，可留作本地参考）：`crazy-er-data.js`（旧版 46 卡文案库）、`assets/er/`（旧版 webp）
- `editor.html` — **仅作者本地使用的后台编辑器**（已从 GitHub 删除，**严禁在公网代码暴露入口，也不要提醒上传到 GitHub**）

## 3. Supabase 云端后端（绝对不要破坏现有表！）
- **Project URL**：`https://fuaawndfglpowqsfgdda.supabase.co`
- **Publishable Key（公开公钥，前端安全）**：`sb_publishable_AClU7T68ervOR8vvd9maFA_-bCh8e7D`
- **严禁事项**：不要把任何 `secret` / `service_role` 密钥写进前端代码。
- **已建好的表与安全 RPC**：
  1. `public.messages`（`board` 为 `'comments'` 或 `'feedback'`）：RLS 仅允许匿名 `SELECT` / `INSERT`；点赞/点踩走 RPC `public.vote_message(msg_id uuid, field text, delta integer)`。
  2. `public.site_stats`（`id = 'visits'`）+ RPC `public.bump_visit()`
  3. `public.question_stats`（`q_id`, `attempts`, `correct`, `wrong`）+ RPC `public.record_answer(qid integer, is_right boolean)`
- **省流策略**：聊天室轮询 `30000ms`，后台 `document.hidden` 时暂停。
- **隔离原则**：`crazy-er-pixel.html` / `crazy-er-pixel-data.js` / `er-poster.js` 保持纯前端本地存档，**不写 Supabase**。
- **暂不加账号系统**：保持默认游客免登录模式。

## 4. 视觉、手感与合规硬性约定（必须遵守）
1. **60-30-10 清爽小程序视觉（V2.8 统一）**：60% 净底（`#f5f5f3` + 白卡 `#ffffff` + 细线 `#e6e8e5` + 轻阴影 `0 2px 10px rgba(0,0,0,0.04)`）、30% 品牌墨绿 `#0f4c43`（主按钮、选中态、进度条）、10% 语义色（红 `#c93b2b` / 琥珀 `#d98a12`）；哈基米紫 `#6c76d9` 仅限搭档头像环、四角星 `✦` 和彩蛋。卡片统一 `border-radius: 14px`，像素小剧场保留在 `border-radius: 12px` 内嵌框（内部像素 SVG 保持 `shape-rendering: crispEdges`）；**严禁 `backdrop-filter: blur`、`font-weight: 900` 与重型 `drop-shadow`**。
2. **手机端优先（`390×844`）**：首屏与各节点卡片紧凑饱满、无横向溢出（`scrollWidth === 390`）、无大片空白断层。
3. **文案直白去剧透**：系统词统一清晰（`心态值 / 金币 / 能力强化 / 主动道具 / 错题复盘 / 康复进度 / 最佳·次优·错误`）；**不在局内剧透标准答案或隐藏彩蛋触发条件**。
4. **合规与安全**：
   - 版权署名统一：`香草哈基米 × Gemini`、**`ZipZipPipe`**（**注意严禁错拼为 `ZIPPIPE`**）、奶蛙非盈利二创声明、医学娱乐简化免责提示。
   - 所有用户导入/分享/云端文本渲染必须经 `escapeHtml()` / `esc()` 转义，严禁裸拼 `innerHTML`。

## 5. 后续可选迭代方向（按需拍板）
- 根据真实玩家反馈微调 **3 大流派羁绊数值**、**Boss 康复血量（`210 / 250 / 280`）** 与 **星币策略树节奏**。
- 可考虑为像素版补充 **好友战报 PK / 挑战码分享** 或继续扩充 **60+ 卡池**（新增更多专科/实习生名场面）。
- 如需补充医学英语/文献高频词表工具，可在主站折叠附录内按需扩展。

## 6. 给 AI 的防破坏与协作守则
- **坦诚锐评，不做老好人**：作者是业余开发者，遇到定位劈叉、版权误区、交互臃肿时直接给出专业判断和取舍建议。
- **每次只推进 1 个小里程碑**：先读目标文件相关段落，做最小增量修改，不要凭记忆重写整份 `index.html`。
- **同步递增 `?v=` 版本号**，并跑真实 `390×844` & `1280×800` 验收与静态安全/锐利度守卫（零 `editor.html` / `service_role` / `backdrop-filter` / `ZIPPIPE` / `2.5px` / `1.5px` / `font-weight: 900`）。
- **每次改完只列出用户需要上传到 GitHub 的具体文件名清单**（严禁包含 `editor.html`）。
