# 智能中台 UI 设计规范

> 版本 v1.0 ｜ 维护：本人 ｜ 适用范围：数据中台、BI 分析平台、企业级后台、AI 交互与知识图谱类界面
> 技术基线：React + Tailwind CSS + Recharts ｜ 令牌命名沿用 CSS 变量语义化方案

---

## 0. 文档说明

### 0.1 这份规范是什么

一份可直接落地到代码的设计契约。它规定：

- **看得见的部分**——颜色、字体、间距、圆角、阴影、图标、组件外观；
- **看不见的部分**——交互状态机、动效节奏、响应式降级、可访问性底线；
- **可执行的部分**——CSS 变量、Tailwind 配置、组件类名组合、给 AI 的生成指令。

### 0.2 优先级规则（重要）

当设计任务与本文档发生冲突时，按以下顺序裁决：

1. **本文档有明确约定的** → 一律按本文档执行，不自行发挥。
2. **本文档未覆盖的** → 由设计者自行判断，但必须满足三条约束：不新增色板外的色值、不破坏 4px 间距基准、不引入新的圆角/阴影层级。
3. **本文档明确禁止的** → 不得以"更美观"为由绕过。
4. **判断后仍有歧义** → 就近类比已有组件，优先复用而非新建。

### 0.3 如何使用

- 做页面：先读 §4 布局栅格 → §8 组件 → §9 交互状态。
- 改样式：先读 §2 色彩、§3 排版、§5 形状与深度。
- 写代码：直接用 §附录 A/B/C 的令牌，不要硬编码。
- 让 AI 生成界面：把 §13 Prompt Guide 作为系统提示附件。

---

## 1. 设计原则与品牌基调

### 1.1 气质定位

| 维度 | 定位 |
|------|------|
| 核心气质 | 科技感、专业、理性、清爽、数据驱动 |
| 色彩氛围 | 亮色系、低饱和、冷色调、蓝为主色 |
| 布局风格 | 侧边栏导航 + 全屏内容区，信息密度中等，卡片承载数据 |
| 装饰特征 | 径向渐变光晕、浅网格纹理、彩色装饰线、缓慢浮动圆点 |
| 图形语言 | 线性 SVG 图标为主，不使用大幅摄影图片 |

### 1.2 五条设计原则

1. **数据优先。** 视觉服务于信息读取，任何装饰不得与数据争夺注意力。
2. **克制用色。** 蓝色只用于"可操作"和"被选中"，其他区域一律中性灰。
3. **层级清晰。** 每个页面必须能一眼分辨：页面标题 → 区块标题 → 卡片标题 → 正文 → 辅助说明，字号与字重同步递减。
4. **节奏一致。** 间距、圆角、阴影只用登记在册的档位，不做"差不多"的微调。
5. **状态完整。** 任何交互元素必须完整定义默认/悬停/聚焦/按下/禁用/加载/错误七种状态。

### 1.3 页面气质

理性、克制、高效。以数据展示为核心，不追求视觉冲击力。

- 功能页统一底色 `#f8fafc`（稳重、长时间阅读不疲劳）。
- 首页/工作台可用 `#f6f9ff`（略带蓝调的开放感）。
- 全站避免大面积高饱和色块、渐变背景、插画。

### 1.4 信息密度

中等偏紧凑。单屏通常 4–8 个信息区块；卡片间距 16–20px；KPI 行最多 8 列并排；图表区用不对称双栏或三栏。留白靠"区块间距"而不是"内部放大"。

### 1.5 适用与不适用

**适用**：数据中台、BI 看板、企业后台、SaaS 控制台、AI 对话/知识图谱管理、指标监控大屏（非投屏场景）。

**不适用**：营销落地页、电商前台、内容社区、游戏/娱乐界面——这些场景需要更强的情绪表达，与本规范的克制基调冲突。

---

## 2. 色彩系统

### 2.1 基础色板（语义令牌）

| 名称 | Hex | CSS 变量 | Tailwind | 用途 |
|------|-----|----------|----------|------|
| Background | `#f8fafc` | `--background` | `bg-background` | 功能页底色 |
| Workbench Background | `#f6f9ff` | `--bg-workbench` | `bg-[#f6f9ff]` | 首页/工作台底色 |
| Foreground | `#0f172a` | `--foreground` | `text-foreground` | 主要文本 |
| Card | `#ffffff` | `--card` | `bg-card` | 卡片/面板背景 |
| Primary | `#2563eb` | `--primary` | `bg-primary` | 品牌主色、主按钮、激活态 |
| Primary Hover | `#1d4ed8` | `--primary-hover` | `bg-blue-700` | 主按钮悬停 |
| Primary Foreground | `#ffffff` | `--primary-foreground` | `text-primary-foreground` | 主色上的文字 |
| Secondary | `#64748b` | `--secondary` | `text-secondary` | 次要文字/图标 |
| Muted | `#f1f5f9` | `--muted` | `bg-muted` | 浅灰底、标签底 |
| Muted Foreground | `#94a3b8` | `--muted-foreground` | `text-muted-foreground` | 占位、辅助说明 |
| Border | `#e2e8f0` | `--border` | `border-border` | 分割线/边框 |
| Ring | `rgba(37,99,235,.2)` | `--ring` | `ring-ring` | 焦点环 |
| Accent | `#0ea5e9` | `--accent` | `bg-accent` | 次强调（Cyan），仅用于装饰与图表 |
| Success | `#10b981` | `--success` | `text-success` | 成功 |
| Warning | `#f59e0b` | `--warning` | `text-warning` | 警告 |
| Destructive | `#ef4444` | `--destructive` | `text-destructive` | 危险/删除 |

### 2.2 中性灰阶（Slate 完整映射）

| 用途 | Tailwind | 色值 |
|------|----------|------|
| 页面背景 | `bg-slate-50` | `#f8fafc` |
| 主要文字（标题/数值） | `text-slate-900` | `#0f172a` |
| 次级标题 | `text-slate-800` | `#1e293b` |
| 正文 | `text-slate-700` | `#334155` |
| 描述文字 | `text-slate-600` | `#475569` |
| 辅助文字 | `text-slate-500` | `#64748b` |
| 占位/极弱文字 | `text-slate-400` | `#94a3b8` |
| 禁用态文字 | `text-slate-300` | `#cbd5e1` |
| 面板边框 | `border-slate-200` | `#e2e8f0` |
| 卡片边框/轻分割 | `border-slate-100` | `#f1f5f9` |
| 卡片背景 | `bg-white` | `#ffffff` |
| 浅灰底/hover | `bg-slate-50` | `#f8fafc` |
| 深一档灰底 | `bg-slate-100` | `#f1f5f9` |

**规律**：文字色随层级每降一级暗度减一档；背景永远只在 50/100/white 三档间切换，不用 200 以上做背景（除进度条轨道）。

### 2.3 主色阶（Blue）

| 用途 | Tailwind | 色值 |
|------|----------|------|
| 主按钮/激活背景 | `bg-blue-600` | `#2563eb` |
| 主按钮 hover | `hover:bg-blue-700` | `#1d4ed8` |
| 主色文字/链接 | `text-blue-600` | `#2563eb` |
| 浅底容器 | `bg-blue-50` | `#eff6ff` |
| 容器内文字 | `text-blue-700` | `#1d4ed8` |
| 容器内强调文字 | `text-blue-900` | `#1e3a8a` |
| 激活边框 | `border-blue-500` / `border-blue-600` | `#3b82f6` / `#2563eb` |
| 选中卡片边框 | `border-blue-400` | `#60a5fa` |
| 激活发光阴影 | `shadow-[0_4px_12px_rgba(37,99,235,0.12)]` | — |

### 2.4 语义色

| 语义 | 文字 | 背景 | 边框 | 场景 |
|------|------|------|------|------|
| 成功 | `text-green-600` / `text-emerald-700` | `bg-green-50` / `bg-emerald-50` | `border-green-200` / `border-emerald-200` | 正常状态、正向增长、Toast 成功 |
| 警告 | `text-amber-600` | `bg-amber-50` | `border-amber-200` | 需关注、阈值临近 |
| 错误/危险 | `text-rose-600` / `text-rose-700` | `bg-rose-50` | `border-rose-200` | 删除操作、失败提示、表单错误 |
| 信息 | `text-blue-600` / `text-blue-700` | `bg-blue-50` | `border-blue-200` | 引导提示、Toast info |
| 中性 | `text-slate-500` | `bg-slate-100` | `border-slate-200` | 无状态标签、默认徽章 |

**语义色永远成对使用**：`bg-*-50` + `text-*-600/700` + `border-*-200`，不单独出现。

### 2.5 装饰色集合

| 颜色 | Hex | 用途 |
|------|-----|------|
| Sky 300/500 | `#7dd3fc` / `#0ea5e9` | 装饰光晕、能力卡片 accent、命令通道 accent |
| Emerald 200/400 | `#a7f3d0` / `#34d399` | 成功、增长指标 |
| Violet 400 | `#a78bfa` | 装饰、图表 |
| Amber 500 | `#f59e0b` | 警告、装饰 |

装饰色只能出现在：渐变光晕、细装饰线、图标底色（带透明度）、图表填充。**不能**用于文字或按钮背景。

### 2.6 图表色板（8 色，按序取用）

```
1 #60a5fa  blue-400      5 #f87171  red-400
2 #34d399  emerald-400   6 #22d3ee  cyan-400
3 #a78bfa  violet-400    7 #f472b6  pink-400
4 #f59e0b  amber-500     8 #a3e635  lime-400
备用：#f97316 orange-500
```

同一图表内不得跳序取色（必须 1→2→3…），跨图表保持一致，保证"同指标同颜色"的一致性认知。

### 2.7 知识图谱节点色

| 节点类型 | 色值 | 图标底 | 半径 |
|----------|------|--------|------|
| Term 业务术语 | `#93C5FD` | `bg-blue-50` | 40px |
| Metric 业务指标 | `#FDBA74` | `bg-orange-50` | 60px |
| Table 数据资产 | `#86EFAC` | `bg-green-50` | 75px |
| Dept 组织部门 | `#A5B4FC` | `bg-indigo-50` | 60px |
| Domain 领域 | 红色系 | — | 90px |
| Dimension 维度 | 紫色系 | — | 40px |
| Report 报表 | 白/浅灰 | — | 40px |
| Person 人员 | 浅紫 | — | 30px |

半径五档：`30 / 40 / 60 / 75 / 90 px`，按节点重要性递增，同一图谱不超过 3 档。

### 2.8 状态点色（StatusDot）

| 状态 | 颜色 | 色值 | 发光 |
|------|------|------|------|
| ok / CLOSED | green | `#22c55e` | `0 0 8px` 同色 |
| warn | amber | `#f59e0b` | 同上 |
| err | red | `#ef4444` | 同上 |
| loading / connecting | blue | `#3b82f6` | 同上 |
| pending | slate | `#94a3b8` | 同上 |

尺寸固定 `8×8px` 圆点；发光用 `boxShadow: 0 0 8px <color>`，不叠加外层容器阴影。

### 2.9 可选中卡片 Accent 色

| Accent | 选中边框 | 选中背景 | 标题色 | 描述色 |
|--------|----------|----------|--------|--------|
| blue | `border-blue-400` | `bg-blue-50` | `text-blue-900` | `text-blue-700/70` |
| green | `border-green-400` | `bg-green-50` | `text-green-900` | `text-green-700/70` |
| amber | `border-amber-400` | `bg-amber-50` | `text-amber-900` | `text-amber-700/70` |
| purple | `border-purple-400` | `bg-purple-50` | `text-purple-900` | `text-purple-700/70` |
| teal | `border-teal-400` | `bg-teal-50` | `text-teal-900` | `text-teal-700/70` |

### 2.10 色彩使用规则

| 级别 | 规则 |
|------|------|
| ✅ 必须 | 一切颜色走 CSS 变量或 Tailwind 语义类，禁止硬编码 `#RRGGBB`（图表/画布/SVG 填充例外） |
| ✅ 必须 | 功能页底色 `#f8fafc`；工作台底色 `#f6f9ff` |
| ✅ 必须 | 卡片背景 `bg-white` + `shadow-sm` + `border-slate-100` 三件套 |
| ✅ 必须 | 正文 `text-slate-700`，次要 `text-slate-500`，禁用 `text-slate-300` |
| ✅ 必须 | 蓝色仅表达"可操作/已选中/主路径"，每屏蓝色元素不超过 3 处主要焦点 |
| ⚠️ 允许 | Hero/装饰区使用径向渐变光晕（透明度 ≤ 0.22） |
| ⚠️ 允许 | 能力卡片用 accent 色做 15% 透明度图标底 |
| 🚫 禁止 | 使用色板外的色值 |
| 🚫 禁止 | 文字与其背景对比度低于 4.5:1（大字号 ≥ 3:1，WCAG AA） |
| 🚫 禁止 | 语义色混用（成功不用绿以外的颜色，危险不用红以外的颜色） |

---

## 3. 字体与排版

### 3.1 字体族（最多 2 种）

| 角色 | 字体栈 | Tailwind | 用途 |
|------|--------|----------|------|
| Sans | `'Inter', 'PingFang SC', system-ui, -apple-system, 'Segoe UI', sans-serif` | `font-sans` | 正文、标题、UI 组件 |
| Mono | `'JetBrains Mono', 'SF Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | `font-mono` | 代码、ID、数据数值、序号 |

中文回退必须包含 `PingFang SC`（macOS）与 `Microsoft YaHei`（Windows）。数字优先使用 `Inter` 的等宽数字特性（`font-variant-numeric: tabular-nums`），保证表格纵向对齐。

### 3.2 字号层级

| 层级 | 字号 | 行高 | 字重 | Tailwind | 用途 |
|------|------|------|------|----------|------|
| Display | 48px | 1.15 | 700/900 | `text-5xl font-bold` | 首页主标题、成熟度大数字 |
| H1 | 30px | 1.25 | 700 | `text-3xl font-bold` | 页面主标题 |
| H2 | 24px | 1.3 | 700 | `text-2xl font-bold` | 区块标题、页面标题（工具栏） |
| H3 | 20px | 1.35 | 600 | `text-xl font-semibold` | 小组标题 |
| H4 | 16px | 1.4 | 600/700 | `text-base font-semibold` | 卡片标题 |
| Lead | 16px | 1.6 | 400 | `text-base font-normal` | 引导文案、摘要 |
| Body | 14px | 1.6 | 400 | `text-sm font-normal` | 正文、表格内容（全站默认） |
| Caption | 12px | 1.5 | 400/500 | `text-xs` | 辅助说明、标签 |
| Eyebrow | 11px | 1.4 | 600/700 | `text-[11px] font-semibold` | 微标、表头、KPI 名称 |
| Micro | 10px | 1.3 | 500 | `text-[10px]` | 极小趋势标注（仅图表内） |

**命名对照**：`Display 48 / H1 30 / H2 24 / H3 20 / H4 16 / Body 14 / Caption 12 / Eyebrow 11`。全局正文默认 14px，不因"看起来小"而放大。

### 3.3 字重使用

| 场景 | 字重 | 组合 |
|------|------|------|
| 页面/区块标题（≥24px） | 700 | `font-bold` |
| 抽屉/弹窗/表单区块标题 | 900 | `text-base font-black` |
| 按钮文字 | 700 | `font-bold` |
| 表单标签 | 900 + 大写 | `text-xs font-black uppercase` |
| 胶囊 Tab 文字 | 900 | `text-xs font-black` |
| 卡片标题 | 700 | `font-bold` |
| KPI 指标名 | 700 + 大写 + 字距 | `text-[11px] uppercase tracking-wider font-bold` |
| 表头 | 600 + 大写 + 字距 | `text-[11px] font-semibold uppercase tracking-wider` |
| 数据数值 | 600 + 等宽 | `font-mono font-semibold` |
| 正文 | 400 | `font-normal` |

900 只用于"需要一眼锁定的短标签"——标题、按钮、Tab、表单标签。长文本一律不超过 700。

### 3.4 字距与行高

| 类型 | 规则 |
|------|------|
| 大标题（≥24px） | `tracking-tight`（-0.02em） |
| 正文 | 默认字距，行高 1.6 |
| 全大写短标签 | `tracking-wider`（0.05em） |
| 数字/ID | `tracking-tight`，`tabular-nums` |

### 3.5 排版规则

| 级别 | 规则 |
|------|------|
| ✅ 必须 | 正文统一 `text-sm`（14px），最小不低于 12px |
| ✅ 必须 | 数据数值用 `font-mono`，与文字形成视觉区分 |
| ✅ 必须 | 标题层级不跳级（H2 下不直接放 H4） |
| ✅ 必须 | 每行中文 ≤ 38 字（约 640px @14px），超长文本 `truncate` 或 `line-clamp-2` |
| ⚠️ 允许 | Hero 标题放大至 48px，但每页最多 1 处 |
| 🚫 禁止 | 使用超过 2 种字体族 |
| 🚫 禁止 | 用字重 700 以上的段落正文 |
| 🚫 禁止 | 全大写英文用于长句（仅限短标签） |

---

## 4. 间距与栅格

### 4.1 基准

全站 4px 基准网格，所有间距为 4 的整数倍。禁止 5px、7px、13px 这类奇数/非倍数值。

### 4.2 间距标尺

| 级别 | 值 | Tailwind | 用途 |
|------|----|----------|------|
| xs | 4px | `p-1` / `gap-1` | 图标与文字、紧凑内联 |
| sm | 8px | `p-2` / `gap-2` | 标签间距、图标间距 |
| md | 12px | `p-3` / `gap-3` | 按钮组、Toast 内边距 |
| lg | 16px | `p-4` / `gap-4` | 表单项间距、卡片间距、区块间距 |
| xl | 20px | `p-5` / `gap-5` | Section 间距、能力卡片内边距 |
| 2xl | 24px | `p-6` / `gap-6` | 卡片内边距、抽屉内边距、页面内边距（桌面） |
| 3xl | 32px | `p-8` / `gap-8` | 大区块分隔 |
| 4xl | 48px | `mt-12` | 页面级留白 |

**固定搭配**（不要临时决定）：
- 表单项之间 `space-y-4`（16px）
- 同一行按钮之间 `gap-3`（12px）
- 卡片内边距 `p-6`（24px），紧凑卡片 `p-4`（16px）
- Section 之间 `mt-5` 或 `gap-5`（20px）
- 页面内边距 `px-4 py-4 md:px-6 md:py-5 xl:px-8`

### 4.3 页面骨架

```
┌──────────────┬───────────────────────────────────────────┐
│ Sidebar      │ Page padding (16/24/32)                   │
│ 256 / 80px   │  ┌─────────────────────────────────────┐  │
│ 固定         │  │ 页头：H2 标题 + 右侧操作按钮组 gap-3 │  │
│ 白底         │  └─────────────────────────────────────┘  │
│ 右侧 1px 边框 │  ┌─────────────────────────────────────┐  │
│              │  │ 筛选栏（可选，白卡片 p-4 rounded-xl） │  │
│              │  └─────────────────────────────────────┘  │
│              │  内容区 flex-1 min-h-0（网格/面板）        │
└──────────────┴───────────────────────────────────────────┘
```

- 侧边栏：展开 256px / 折叠 80px，`transition-all duration-300`
- 主内容容器：`max-w-[1880px] mx-auto`
- 内容区必须 `flex-1 min-h-0`，防止长内容把页面撑出滚动条
- 移动端（<768px）侧边栏隐藏，改用底部导航 `fixed bottom-0 h-14 md:hidden`

### 4.4 栅格与布局模式

| 模式 | 类名 | 场景 |
|------|------|------|
| 单栏全宽 | `flex h-full flex-col` | 列表页、详情页 |
| 不对称双栏 | `grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.55fr)_400px]` | 工作台主布局（主区 + 固定 400px 侧栏） |
| 三栏图表行 | `grid grid-cols-1 xl:grid-cols-3 gap-4` | 图表并排 |
| KPI 八列 | `grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4` | 指标行 |
| 能力卡片四列 | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4` | 模块矩阵 |
| 内容三列 | `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4` | 卡片列表 |

**栅格约定**：以 12 栏为心智模型——主区 8 栏 + 侧栏 4 栏（1.55fr ≈ 8/12），三栏即 4/4/4，四列即 3/3/3/3，八列即 1.5 栏（仅 KPI 使用，允许破格）。所有 Grid 必须有 `grid-cols-1` 兜底。

### 4.5 断点

| 断点 | 宽度 | 前缀 | 触发变化 |
|------|------|------|----------|
| sm | 640px | `sm:` | 卡片 2 列 |
| md | 768px | `md:` | 筛选栏横排、底部导航隐藏、KPI 4 列 |
| lg | 1024px | `lg:` | 侧边栏展开、卡片 4 列 |
| xl | 1280px | `xl:` | KPI 8 列、不对称双栏、三图表行 |

### 4.6 间距规则

| 级别 | 规则 |
|------|------|
| ✅ 必须 | 只用 flex / grid 布局 |
| ✅ 必须 | 间距取 4 的倍数 |
| ✅ 必须 | 主容器 `max-w-[1880px] mx-auto` |
| ✅ 必须 | 卡片内部先定内边距，再排内容，不用 margin 拼凑 |
| 🚫 禁止 | `float` 布局 |
| 🚫 禁止 | 用 `!important` 覆盖间距 |
| 🚫 禁止 | 嵌套超过 3 层的卡片（视觉噪音） |

---

## 5. 形状、深度与边框

### 5.1 圆角体系

| 令牌 | 值 | 类 | 用于 |
|------|----|----|------|
| radius-sm | 8px | `rounded-md` | 小控件、Tab 内项、图标底 |
| radius-base | 12px | `rounded-xl` | **按钮、输入框、Toast、紧凑卡片、导航项** |
| radius-card | 16px | `rounded-2xl` | 标准卡片、抽屉区块 |
| radius-lg | 24px | `rounded-[24px]` | 弹窗、玻璃面板 |
| radius-xl | 26px | `rounded-[26px]` | 能力卡片（首页模块矩阵） |
| radius-full | 9999px | `rounded-full` | 标签、徽章、头像、进度条、状态点 |

**记忆口诀**：按钮 12、卡片 16、弹窗 24、能力卡 26、标签全圆。同类组件圆角必须一致，不允许按钮 12 而输入框 10。

### 5.2 阴影层级

| 层级 | CSS 值 | Tailwind | 用途 |
|------|--------|----------|------|
| L1 | `0 1px 2px rgba(15,23,42,.04)` | `shadow-sm` | 卡片默认 |
| L2 | `0 4px 12px rgba(15,23,42,.08)` | `hover:shadow-md` | 卡片悬停 |
| L3 | `0 8px 24px rgba(15,23,42,.12)` | `shadow-lg` | 下拉、Toast |
| L4 | `0 12px 32px rgba(37,99,235,.12)` | `shadow-[0_12px_32px_rgba(37,99,235,0.12)]` | 蓝色发光（图表 Tooltip、渐变 Tab 激活） |
| L5 | `0 16px 48px rgba(15,23,42,.16)` | `shadow-2xl` | 抽屉、模态框 |
| L6 | `0 24px 80px rgba(15,23,42,.18)` | 自定义 | 删除确认弹窗 |
| L7 | `0 8px 18px rgba(92,116,255,.18)` | 自定义 | 对话用户头像发光 |

阴影只用"更远=更大更淡"的物理逻辑，色相统一带蓝调（不用纯黑）。**禁止** `rgba(0,0,0,0.3)` 及以上重阴影。

### 5.3 边框规范

| 场景 | 类 |
|------|-----|
| 卡片 | `border border-slate-100` |
| 面板/容器 | `border border-slate-200` |
| 表格外框 | `border border-slate-200 rounded-xl overflow-hidden` |
| 表格行分隔 | `border-t border-slate-100` |
| 侧边栏右分割 | `border-r border-slate-200` |
| 抽屉头/尾分割 | `border-b border-slate-100` / `border-t border-slate-100` |
| 可悬停卡片 | `border-slate-200` → `hover:border-sky-200` |
| 选中卡片 | `border-2 border-{accent}-400` |
| 输入框 | `border border-slate-200` → `focus:border-blue-500` |
| 胶囊 Tab 容器 | 无边框，`bg-slate-100 p-1 rounded-xl` |

### 5.4 规则

| 级别 | 规则 |
|------|------|
| ✅ 必须 | 卡片 `shadow-sm` → hover `shadow-md`（配合 `transition-shadow`） |
| ✅ 必须 | 弹层类（抽屉/弹窗）用 `shadow-2xl` 建立层级 |
| ✅ 必须 | 圆角与阴影配套：小圆角配小阴影，大圆角配大阴影 |
| ⚠️ 允许 | 主按钮/激活导航使用蓝色发光阴影 |
| 🚫 禁止 | 同一层级使用两种不同阴影 |
| 🚫 禁止 | 用 `border-2` 做默认态（仅选中/激活可用） |

---

## 6. 图标规范

### 6.1 风格

线性描边（stroke）风格，24×24 设计网格，圆角线端。形似 Lucide/Feather 体系——以线条勾勒轮廓，不用面性填充图标，不用彩色多色图标，不用拟物插画。

### 6.2 绘制参数

| 参数 | 值 | 说明 |
|------|-----|------|
| viewBox | `0 0 24 24` | 强制统一，缩放不失真 |
| fill | `none` | 描边图标 |
| stroke | `currentColor` | 颜色继承文字色，便于状态切换 |
| stroke-width | `2`（默认）／`3`（≤12px 微图标） | 小尺寸加粗以保持可辨识 |
| stroke-linecap | `round` | 圆头 |
| stroke-linejoin | `round` | 圆角转折 |
| 内部留白 | 2px（图形占 20×20 区域） | 视觉重量一致 |

```html
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round">
  <path d="..."/>
</svg>
```

### 6.3 尺寸阶梯

| 尺寸 | 类 | 场景 |
|------|----|------|
| 10px | `w-2.5 h-2.5` | 微型趋势箭头（配 `stroke-width="3"`） |
| 12px | `w-3 h-3` | 内联标注、气泡操作按钮内图标 |
| 14px | `w-3.5 h-3.5` | Toast 图标、紧凑按钮内图标 |
| 16px | `w-4 h-4` | **最常用**：按钮、输入框前缀、表格操作 |
| 20px | `w-5 h-5` | 侧边栏导航、卡片标题图标 |
| 24px | `w-6 h-6` | 区块标题、工具栏主操作 |
| 40px | `w-10 h-10` | 统计卡片图标底、抽屉标题图标 |
| 48px | `w-12 h-12` | 空状态主图标 |

同一行内的图标尺寸必须一致；图标与文字间距：12px 图标配 `gap-1`，16px 配 `gap-2`，20px 配 `gap-3`。

### 6.4 图标容器

| 容器 | 类 | 说明 |
|------|-----|------|
| 方形浅底（小） | `w-8 h-8 rounded-lg bg-{color}-50` + 16px 图标 | 列表行、面板操作 |
| 方形浅底（中） | `w-10 h-10 rounded-xl bg-{color}-50 border border-slate-100` + 20px 图标 | 统计卡片、抽屉标题 |
| 实心主色 | `w-10 h-10 rounded-xl bg-blue-600` + 白色 20px 图标 | 关键指标、品牌位 |
| 半透明点缀 | `w-11 h-11 rounded-2xl` + `style="background:{accent}15; color:{accent}"` | 能力卡片 |
| 无容器 | 直接 `text-slate-400` | 内联、按钮内 |

### 6.5 图标颜色

| 场景 | 颜色 |
|------|------|
| 默认（次要） | `text-slate-400` |
| 与文字并排 | `text-slate-500`（跟随文字层级） |
| 可交互图标按钮 | `text-slate-400` → `hover:text-slate-600` |
| 主操作 | `text-blue-600` 或白色（在主色实心底上） |
| 语义 | 成功 `text-green-500`、警告 `text-amber-500`、危险 `text-rose-500` |

### 6.6 使用规则

| 级别 | 规则 |
|------|------|
| ✅ 必须 | 全部使用同一图标库（推荐 Lucide），不混用多套风格 |
| ✅ 必须 | 纯图标按钮必须有 `aria-label` 或 `title` |
| ✅ 必须 | 图标可点击时，点击热区 ≥ 32×32px（`p-2` 包裹） |
| ✅ 必须 | 用 `currentColor` 上色，禁止在 SVG 内写死 hex |
| ⚠️ 允许 | 有语义歧义的图标，配文字标签一起出现 |
| 🚫 禁止 | 缩放非等比（宽高必须相等） |
| 🚫 禁止 | 使用 emoji 作为功能图标 |
| 🚫 禁止 | 图标内叠加多重描边或渐变填充 |

---

## 7. 动效系统

### 7.1 时长与缓动

| 类型 | 时长 | 缓动 | 用途 |
|------|------|------|------|
| 微交互 | 150ms | `cubic-bezier(0.4,0,0.2,1)` | 颜色、边框、透明度变化 |
| 状态切换 | 200ms | 同上 | 阴影、展开折叠 |
| 元素位移/滑入 | 300ms | 同上 | 侧边栏、抽屉、卡片上浮 |
| 数据增长 | 800–1200ms | `ease-out` | 数字滚动、进度条填充（700ms） |

标准缓动统一 `--ease-standard: cubic-bezier(0.4, 0, 0.2, 1)`。

### 7.2 过渡映射

| 变化属性 | 类 |
|----------|-----|
| 颜色/背景/边框 | `transition-colors duration-150` |
| 阴影 | `transition-shadow duration-200` |
| 全部（含 transform） | `transition-all duration-300` |
| 透明度 | `transition-opacity duration-150` |
| 位移 | `transition-transform duration-300` |

### 7.3 关键帧

```css
/* 抽屉/页面从左侧滑入 */
@keyframes slideInFromLeft {
  0%   { opacity: 0; transform: translateX(-50px); }
  100% { opacity: 1; transform: translateX(0); }
}
.animate-slide-in-from-left { animation: slideInFromLeft .5s ease-out forwards; }

/* Toast 淡入 */
@keyframes fadeIn { 0% { opacity: 0 } 100% { opacity: 1 } }

/* 卡片交错淡入上浮 */
@keyframes fadeSlideUp {
  0%   { opacity: 0; transform: translateY(12px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fade-slide-up { animation: fadeSlideUp .45s ease-out both; }
```

交错入场：`style={{ animationDelay: `${index * 60}ms` }}`，最多 6 个元素参与，总延迟不超过 360ms。

### 7.4 组件级动效

| 组件 | 动效 |
|------|------|
| 侧边栏 | 宽度 256↔80px，`transition-all duration-300` |
| 抽屉 | 右侧滑入 `translate-x-full → 0`，300ms |
| 卡片 hover | `hover:-translate-y-1 hover:shadow-md`，300ms |
| 命令通道卡片 | `hover:-translate-y-1` + 左侧装饰线保持不动 |
| 操作面板箭头 | `group-hover:translate-x-1 transition-transform` |
| 进度条 | 宽度 `transition-all duration-700` |
| 区块加载器 | 3 个圆点 `animate-bounce`，延迟 0/150/300ms |
| 数字滚动 | `requestAnimationFrame` + 插值，800–1200ms |
| 骨架屏 | `animate-pulse` |
| 加载环 | `w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin` |

### 7.5 规则

| 级别 | 规则 |
|------|------|
| ✅ 必须 | 所有交互元素至少带 `transition-colors` |
| ✅ 必须 | 动效只解释"状态变化"，不做装饰性循环动画（除装饰背景的 `animate-pulse`） |
| ✅ 必须 | 尊重 `prefers-reduced-motion`，命中时关闭位移与循环动画 |
| ⚠️ 允许 | 数据卡片入场交错淡入 |
| 🚫 禁止 | 单次动效超过 1.2s |
| 🚫 禁止 | `animation-delay` 超过 500ms（加载器除外） |
| 🚫 禁止 | 用动效替代加载状态说明（必须有文字/骨架） |

---

## 8. 组件样式

### 8.1 页面骨架模板

```jsx
<div className="flex h-full bg-[#f8fafc] flex-col relative">
  {/* 页头 */}
  <div className="flex items-center justify-between">
    <h2 className="text-2xl font-bold text-slate-900">页面标题</h2>
    <div className="flex gap-3">{/* 操作按钮组 */}</div>
  </div>

  {/* 筛选栏（可选） */}
  <div className="mt-4 flex flex-col md:flex-row items-stretch md:items-center gap-4
                  bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
    {/* 筛选控件 */}
  </div>

  {/* 内容区 */}
  <div className="flex-1 min-h-0 mt-4">{/* 网格或面板 */}</div>
</div>
```

### 8.2 按钮

| 变体 | 类 | 用途 |
|------|-----|------|
| Primary | `px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-2` | 确认/保存/发送 |
| Secondary | `px-4 py-2 text-sm font-bold text-slate-600 rounded-xl hover:bg-slate-50 transition-colors` | 取消/返回 |
| Outline | `px-4 py-2 text-sm font-bold text-blue-600 border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors` | 次要强调 |
| Ghost | `p-2 text-slate-400 rounded-xl hover:text-slate-600 hover:bg-slate-100 transition-colors` | 工具栏图标按钮 |
| Danger | `px-4 py-2 bg-rose-600 text-white text-sm font-bold rounded-xl hover:bg-rose-700 transition-colors` | 删除/不可逆操作 |

**尺寸**：sm 32px `px-3 py-1.5 text-xs` ／ md 40px `px-4 py-2 text-sm` ／ lg 48px `px-6 py-3 text-base`。

**规则**：统一 `rounded-xl`；同行按钮 `gap-3`；底部操作区 `flex justify-end gap-3`，主操作在最右；一屏只有一个 Primary；危险操作必须配二次确认。

### 8.3 表单

```jsx
{/* FormField 完整结构 */}
<div className="space-y-1.5">
  <div className="flex items-center justify-between">
    <label className="text-xs font-black text-slate-500 uppercase">
      <span className="mr-1 text-rose-500">*</span>字段名
    </label>
    <span className="text-[11px] text-slate-400">提示文字</span>
  </div>
  <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5
    text-sm outline-none focus:border-blue-500 focus:bg-white
    placeholder:text-slate-400 transition-all" />
  <p className="text-xs text-rose-500">错误信息</p>
</div>
```

| 控件 | 关键类 |
|------|--------|
| Input | `w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400` |
| Textarea | 同上 + `resize-none` + `rows={4}` |
| Select | 同上（`appearance-none` + 自绘箭头） |
| Search | 外层 `relative`，图标 `absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400`，输入框 `pl-10` |
| InlineError | `text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2` |
| Checkbox | `w-5 h-5 rounded-md border-2 border-slate-200 peer-checked:bg-blue-600 peer-checked:border-blue-600 transition-all` |

**状态**：默认 `bg-slate-50` → 聚焦 `focus:border-blue-500 focus:bg-white`（底色变白是"激活"的关键信号）→ 错误 `border-rose-300 focus:border-rose-500` → 禁用 `disabled:opacity-50 disabled:cursor-not-allowed`。

### 8.4 卡片族

| 组件 | 类 |
|------|-----|
| SurfaceCard | `bg-white rounded-2xl p-6 shadow-sm border border-slate-100` |
| 紧凑卡片 | `bg-white rounded-xl p-6 border border-slate-100 shadow-sm` |
| 可悬停卡片 | 上述 + `hover:shadow-md transition-shadow` |
| StatCard | `bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow` |
| GlassPanel | `rounded-[24px] border border-slate-200 bg-white p-5 md:p-6 shadow-sm` + 三层径向渐变背景 |
| SelectableCard | 未选 `rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-md hover:border-slate-300 cursor-pointer`；选中 `border-2 border-{accent}-400 bg-{accent}-50` |
| IconBadgeCard | `flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-4` + 40px 图标底 |
| CapabilityCard | `rounded-[26px] border border-slate-200 bg-slate-50 p-5 hover:-translate-y-1 hover:border-sky-200 hover:bg-sky-50 transition-all duration-300` + 右上角 `blur-3xl` 装饰圆 |

**StatCard 内部结构**：图标块（40px 主色实心）+ 右侧同比（`text-sm font-medium text-green-500` 带 12px 箭头）→ 指标名（`text-[11px] uppercase tracking-wider font-bold text-slate-400`）→ 数值（`text-base font-bold text-slate-900`）。

### 8.5 KPI 指标行

```jsx
<div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4">
  <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm
                  hover:shadow-md transition-shadow">
    <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center mb-2">
      <Icon className="w-4 h-4 text-blue-500" />
    </div>
    <h3 className="text-[11px] uppercase tracking-wider font-bold text-slate-400">指标名</h3>
    <p className="text-base font-bold text-slate-900 mt-0.5">1,234</p>
  </div>
</div>
```

最多 8 列，超过 8 个指标必须分页或滚动，不压成 10 列。

### 8.6 标签页导航

| 类型 | 结构 | 场景 |
|------|------|------|
| 下划线式（首选） | 容器 `flex border-b border-slate-200`；项 `px-4 py-3 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors`；激活 `text-blue-600 border-b-2 border-blue-600` | 页面级主 Tab |
| 胶囊式 | 容器 `flex bg-slate-100 p-1 rounded-xl`；项 `px-4 py-2 rounded-lg text-xs font-black text-slate-500`；激活 `bg-white shadow-sm text-blue-600` | 子视图切换 |
| 渐变式 | 容器 `inline-flex gap-1 rounded-xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-white to-slate-50 p-1 shadow-sm`；激活 `bg-white text-blue-600 shadow-[0_4px_12px_rgba(37,99,235,0.12)] ring-1 ring-blue-100` | 强调型切换（筛选维度） |

同一页面只用一种 Tab 样式。

### 8.7 标签与徽章

```jsx
<span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                 bg-slate-100 text-slate-500">标签</span>
```

配色映射：中性 `bg-slate-100 text-slate-500`；主色 `bg-blue-50 text-blue-700`；成功 `bg-green-50 text-green-600`；警告 `bg-amber-50 text-amber-600`；错误 `bg-red-50 text-red-600`。统一 `rounded-full`，高度 20–22px，字重不超过 500（区别于按钮的 700）。

### 8.8 表格

```jsx
<div className="w-full border border-slate-200 rounded-xl overflow-hidden">
  <table className="w-full">
    <thead>
      <tr className="bg-slate-50/50">
        <th className="px-4 py-3 text-left text-[11px] font-semibold text-slate-400
                       uppercase tracking-wider">列名</th>
      </tr>
    </thead>
    <tbody>
      <tr className="hover:bg-slate-50 transition-colors border-t border-slate-100">
        <td className="px-4 py-3 text-sm text-slate-700">内容</td>
      </tr>
    </tbody>
  </table>
</div>
```

| 要素 | 规范 |
|------|------|
| 外框 | `border border-slate-200 rounded-xl overflow-hidden` |
| 表头 | `bg-slate-50/50` + 11px 大写 + `text-slate-400` |
| 单元格 | `px-4 py-3 text-sm text-slate-700` |
| 行 hover | `hover:bg-slate-50 transition-colors` |
| 行分隔 | `border-t border-slate-100`（不用斑马纹） |
| 数值列 | 右对齐 `text-right font-mono` |
| 操作列 | 右对齐，图标按钮 `p-2 rounded-lg hover:bg-slate-100` |
| 空数据 | 表格内嵌 EmptyState，不隐藏表头 |

### 8.9 侧边栏

```jsx
<aside className="bg-white border-r border-slate-200 shadow-sm transition-all duration-300"
       style={{ width: open ? 256 : 80 }}>
  <div className="p-6 border-b border-slate-50">
    <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
      <span className="text-white font-black text-lg">智</span>
    </div>
  </div>
  <nav className="flex-1 px-4 space-y-1.5 mt-6 overflow-y-auto">
    {/* 一级默认 */}
    <button className="w-full px-4 py-3 rounded-xl transition-all text-slate-500
                       hover:bg-slate-50 flex items-center gap-3">
      <Icon className="w-5 h-5" /><span>导航名</span>
    </button>
    {/* 一级激活 */}
    <button className="w-full px-4 py-3 rounded-xl transition-all bg-blue-600 text-white
                       shadow-xl shadow-blue-200 flex items-center gap-3">
      <Icon className="w-5 h-5" /><span>导航名</span>
    </button>
  </nav>
</aside>
```

| 状态 | 一级项 | 子级项 |
|------|--------|--------|
| 默认 | `text-slate-500 hover:bg-slate-50 rounded-xl` | `text-slate-500 hover:bg-slate-50 rounded-lg text-sm` |
| 激活 | `bg-blue-600 text-white shadow-xl shadow-blue-200 rounded-xl` | `bg-blue-50 text-blue-600 rounded-lg text-sm font-medium` |

激活态一级项用"实心蓝 + 发光阴影"建立强锚点；子级用"浅蓝底 + 蓝字"弱化，避免双重强调。

### 8.10 抽屉（Drawer）

```jsx
<div className="fixed inset-0 z-50 flex">
  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
  <div className="absolute right-0 top-0 bottom-0 bg-white shadow-2xl flex flex-col"
       style={{ width: 480 }}>
    <div className="px-6 py-4 border-b border-slate-100">
      <h3 className="text-base font-black text-slate-800">{title}</h3>
      <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
    </div>
    <div className="flex-1 overflow-y-auto p-6 bg-slate-50/60">{/* DrawerSection */}</div>
    <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3">
      <button className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50
                         rounded-xl transition-colors">取消</button>
      <button className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl
                         hover:bg-blue-700 transition-colors">保存</button>
    </div>
  </div>
</div>
```

默认宽 480px（可 520px）；支持 ESC 关闭、点击遮罩关闭、内容区独立滚动、打开时锁定 body 滚动、焦点移入面板并做焦点环陷阱。

**DrawerSection**（抽屉内分区）：`rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden mb-4`，头部 `px-4 py-3 border-b border-slate-100 bg-slate-50/80`，内容 `p-4`。

### 8.11 删除确认弹窗

```jsx
<div className="fixed inset-0 z-[70] flex items-center justify-center">
  <div className="absolute inset-0 bg-slate-900/45 backdrop-blur-sm" />
  <div className="relative w-full max-w-md mx-4 rounded-[24px] border border-slate-200
                  bg-white shadow-[0_24px_80px_rgba(15,23,42,0.18)]">
    <div className="border-b border-slate-100 px-6 py-5">
      <div className="h-11 w-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <h3 className="text-base font-black text-slate-800 mt-3">确认删除</h3>
    </div>
    <div className="px-6 py-5">
      <div className="rounded-2xl border border-rose-100 bg-rose-50/70 px-4 py-3">
        <p className="text-sm text-rose-700">删除后数据不可恢复，请确认操作。</p>
      </div>
    </div>
    <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
      <button className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50
                         rounded-xl transition-colors">取消</button>
      <button className="px-4 py-2 bg-rose-600 text-white text-sm font-bold rounded-xl
                         hover:bg-rose-700 transition-colors">删除</button>
    </div>
  </div>
</div>
```

只在不可逆操作使用；必须写明"后果"而不是"确认吗"；危险按钮文案用动词（删除/清空/停用），不用"确定"。

### 8.12 Toast 通知

| 类型 | 类 |
|------|-----|
| 成功 | `bg-emerald-50 border border-emerald-200 text-emerald-700` |
| 错误 | `bg-rose-50 border border-rose-200 text-rose-700` |
| 信息 | `bg-blue-50 border border-blue-200 text-blue-700` |

容器：`fixed top-6 left-1/2 -translate-x-1/2 z-[9999] animate-[fadeIn_.2s_ease-out]`；内层 `flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg`；右侧关闭按钮 `ml-2 opacity-50 hover:opacity-100 transition-opacity` + 14px 关闭图标。默认 3s 自动消失，可由用户手动关闭。

### 8.13 对话气泡（AI 交互）

| 角色 | 结构 |
|------|------|
| 用户 | 右对齐 `flex justify-end gap-2.5`；气泡 `max-w-[75%] rounded-2xl rounded-br-md bg-blue-50 border border-blue-100 px-4 py-2.5 shadow-sm`，文字 `text-sm leading-relaxed text-slate-700`；头像 `h-8 w-8 rounded-full bg-gradient-to-br from-[#5C74FF] to-[#7C57E8] shadow-[0_8px_18px_rgba(92,116,255,0.18)]` |
| AI | 左对齐 `flex gap-2.5`；头像 `h-8 w-8 rounded-full bg-blue-600` + 白色 Sparkles 图标；内容区 `max-w-[85%]` |
| 气泡操作 | `mt-1.5 flex items-center gap-1`；按钮 `rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-400 hover:text-blue-500 hover:bg-blue-50 transition-colors` |

用户气泡用"缺角"（`rounded-br-md`）指向头像侧，AI 气泡不加缺角——形状本身承担归属区分。

### 8.14 状态类组件

| 组件 | 结构 |
|------|------|
| StatusDot | `inline-block w-2 h-2 rounded-full` + 内联 `backgroundColor` 与 `boxShadow: 0 0 8px <color>` |
| HealthRow | `flex items-center gap-3`；图标底 `w-8 h-8 rounded-xl bg-slate-50 border border-slate-100`；名称 `text-sm font-semibold text-slate-800` + StatusDot + 状态文字 `text-xs text-slate-500`；明细 `text-xs text-slate-400 truncate` |
| MetricRow | `flex items-center justify-between text-sm`；标签 `text-slate-500`；右侧色点 `h-2 w-2 rounded-full` + 数值 `font-mono font-semibold text-slate-900` |

### 8.15 数据展示类

| 组件 | 结构 |
|------|------|
| AnimatedNumber | `font-mono font-semibold text-slate-900`，ease-out 800–1200ms，`requestAnimationFrame` 插值 |
| Progress Bar | 轨道 `h-2 rounded-full bg-slate-100`；填充 `h-full rounded-full transition-all duration-700` + `linear-gradient(90deg, <color>, rgba(191,219,254,.92))` + `box-shadow: 0 0 12px <color>33` |
| 成熟度面板 | 大数字 `text-5xl font-black text-slate-900` + `/100` 后缀 `text-sm text-slate-400`；维度行 `text-xs font-semibold text-slate-600` + 右侧 `text-xs font-mono text-slate-400`；双列信息卡 `grid grid-cols-2 gap-3` + `rounded-2xl border border-slate-200 p-3`；建议框 `rounded-2xl border border-sky-100 bg-sky-50/80 p-4` |
| CommandTrack | `relative rounded-3xl border border-slate-200 bg-white px-4 py-4 hover:-translate-y-1 hover:border-sky-200 transition-all duration-300`；左侧装饰线 `absolute left-0 top-5 h-12 w-1 rounded-full`；序号 `text-3xl font-black text-slate-200 font-mono`（01/02/03）；右下箭头 `group-hover:translate-x-1` |
| OperationPanel | `rounded-3xl border border-sky-400/15 bg-sky-50 p-5`；每行 `flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-slate-100 hover:bg-blue-50 hover:border-blue-200 transition-all` |

### 8.16 状态反馈类

| 组件 | 结构 |
|------|------|
| SectionLoader | `flex items-center justify-center py-12` + 3 个 `h-3 w-3 rounded-full bg-sky-400 animate-bounce`，延迟 0/150/300ms |
| SectionError | `flex flex-col items-center gap-3 text-center py-12`；`AlertTriangle size={28} text-amber-500`；说明 `text-sm text-slate-600`；重试 `rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-sky-600 hover:bg-sky-50 hover:border-sky-200` |
| EmptyState | `flex flex-col items-center justify-center py-16 text-slate-400`；图标 `w-12 h-12 mb-4 text-slate-300`；主文案 `text-sm font-medium`；副文案 `text-xs mt-1`（必须给"下一步做什么"） |
| Spinner | `w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin` |

四者的区别必须清楚：**加载中**用 Loader（≥300ms 才出现，避免闪烁）；**失败**用 Error + 重试；**无数据**用 EmptyState + 引导；**操作结果**用 Toast。

### 8.17 图表（Recharts）

```jsx
<CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
<XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} />
<YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
<Bar dataKey="value" fill="#60a5fa" radius={[8, 8, 0, 0]} />
```

统一 Tooltip：

```js
{
  background: '#ffffff',
  border: '1px solid #dbeafe',
  borderRadius: 16,
  boxShadow: '0 12px 32px rgba(37,99,235,0.12)',
  fontSize: 13,
}
```

| 项 | 规范 |
|----|------|
| 网格线 | `#f1f5f9`，虚线 `3 3`，只保留水平线 |
| 轴文字 | `#94a3b8`，12px |
| 柱状圆角 | `[8, 8, 0, 0]` |
| 环形图 | `innerRadius 56 / outerRadius 94 / paddingAngle 3 / stroke #fff / strokeWidth 2` |
| 颜色 | 严格按 §2.6 色板顺序取用 |
| 空图 | 保留坐标轴，中央显示 EmptyState |

### 8.18 知识图谱

节点圆形填充节点色，半径五档（30/40/60/75/90）；连线 `stroke="#e2e8f0"` 1px；节点标签 `text-xs text-slate-600`，悬停时升高一级并显示关联边高亮（`stroke="#93c5fd"` 2px）。图例使用 §2.7 的色点 + 文字，右对齐排列。

### 8.19 滚动条

```css
.scrollbar-tech { scrollbar-width: thin; scrollbar-color: rgba(96,165,250,.45) rgba(239,246,255,.9); }
.scrollbar-tech::-webkit-scrollbar { width: 10px; height: 10px; }
.scrollbar-tech::-webkit-scrollbar-track { background: rgba(239,246,255,.72); border-radius: 999px; }
.scrollbar-tech::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, rgba(147,197,253,.95), rgba(96,165,250,.9));
  border-radius: 999px; border: 2px solid rgba(239,246,255,.95);
}
.scrollbar-thin { scrollbar-width: thin; scrollbar-color: rgba(148,163,184,.35) transparent; }
.scrollbar-thin::-webkit-scrollbar { width: 4px; height: 4px; }
.scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(148,163,184,.35); border-radius: 999px; }
```

主内容区用 `.scrollbar-tech`，抽屉/紧凑面板用 `.scrollbar-thin`。

### 8.20 装饰背景

```css
.bg-glow {           /* 浅光晕：卡片背景 */
  background-image:
    radial-gradient(circle at 0% 0%, rgba(96,165,250,.05), transparent 26%),
    radial-gradient(circle at 100% 100%, rgba(191,219,254,.14), transparent 30%);
}
.bg-glow-strong {    /* 强光晕：Hero 背景 */
  background-image:
    radial-gradient(circle at 20% 0%, rgba(96,165,250,.16), transparent 28%),
    radial-gradient(circle at 90% 10%, rgba(191,219,254,.22), transparent 28%),
    radial-gradient(circle at 50% 100%, rgba(125,211,252,.14), transparent 30%);
}
.bg-grid {           /* 网格纹理 */
  background-image:
    linear-gradient(rgba(148,163,184,.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148,163,184,.04) 1px, transparent 1px);
  background-size: 56px 56px;
}
```

装饰层必须 `pointer-events-none absolute inset-0`，整体 `opacity ≤ 0.45`，且不得覆盖文字。

---

## 9. 交互状态

### 9.1 状态总表（每个交互元素都必须定义）

| 状态 | 视觉手段 | 触发 |
|------|----------|------|
| Default | 基础样式 | — |
| Hover | 背景 +1 档 / 边框升一档 / 阴影 L1→L2 | `mouseenter`（移动端禁用） |
| Focus-visible | `ring-2 ring-blue-500/30` + `border-blue-500` | 键盘 Tab |
| Active / Pressed | 背景 -1 档（`active:bg-blue-700`）或 `scale-[0.99]` | `mousedown` |
| Selected | 蓝色边框 2px + 浅蓝底 + 文字变深蓝 | 点选 |
| Disabled | `opacity-50 cursor-not-allowed`，不响应 hover | `disabled` |
| Loading | 文案换 Spinner 或加 14px 旋转图标，按钮保留宽度 | 异步提交 |
| Error | 红色边框 + 底部错误文案 + 图标 | 校验失败 |

### 9.2 Hover 规范

| 元素 | Hover 变化 |
|------|-----------|
| 主按钮 | 背景 `blue-600 → blue-700` |
| 次按钮 | 背景透明 → `bg-slate-50` |
| 幽灵图标按钮 | 图标 `slate-400 → slate-600`，底 `transparent → slate-100` |
| 卡片 | 阴影 `sm → md`（可再加 `-translate-y-1`，仅能力卡/命令卡） |
| 表格行 | `bg-slate-50` |
| 导航项 | `bg-slate-50`，文字 `slate-500 → slate-700` |
| 链接 | 加下划线或加深一档色 |

Hover 只做"轻微前移"，位移不超过 4px，禁止放大、旋转、发光闪烁。

### 9.3 焦点（键盘可达）

- 全部可交互元素必须有可见焦点态：`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-1`。
- 输入类用 `focus:border-blue-500 focus:bg-white`（底色由灰变白是主信号）。
- 禁止 `outline: none` 后不给任何替代。
- Tab 顺序遵循 DOM 顺序，弹层打开时焦点移入并循环（焦点陷阱），关闭后焦点回到触发元素。
- 快捷键：抽屉/弹窗 `Esc` 关闭，`Cmd/Ctrl + Enter` 提交，`/` 聚焦搜索框。

### 9.4 选中与激活

- 单选/多选卡片：`border-2` + accent 浅底 + 标题 accent-900。
- Tab 激活：下划线式用 2px 底边；胶囊式用白底 + 阴影 + 蓝字。
- 导航激活：一级实心蓝 + `shadow-blue`，子级 `bg-blue-50 text-blue-600`。
- 激活态必须同时改变**至少两个**视觉通道（如底色 + 文字色），不能只靠颜色微差。

### 9.5 禁用

- 禁用不是"最后手段"：能给出原因的，优先保留可点击并在点击时提示原因。
- 禁用样式统一 `opacity-50 cursor-not-allowed`，且移除 hover/active 效果。
- 禁用元素必须有 `title` 或旁边说明，解释为什么不可用。

### 9.6 加载

| 场景 | 方案 |
|------|------|
| 首屏/区块 | 骨架屏（`animate-pulse` 灰块，形状贴近真实内容） |
| 局部刷新 | SectionLoader（3 点） |
| 按钮提交 | 按钮内 14px Spinner + 文案改"提交中…"，宽度不变防抖动 |
| 长任务 | 进度条 + 百分比 + 可取消 |
| 图表 | 骨架 + 淡入，不用 Spinner 覆盖 |

加载超过 300ms 才显示指示器，避免闪烁；超过 10s 必须给"仍在处理"文案。

### 9.7 反馈与层级（z-index）

| 层 | z-index | 说明 |
|----|---------|------|
| 内容 | 0 | 常规流 |
| 吸顶工具栏/表头 | 10–20 | `sticky` |
| 侧边栏 / 底部导航 | 30–40 | — |
| 抽屉 / 遮罩 | 50 | `z-50` |
| 下拉菜单 / 气泡卡片 | 60 | 需高于抽屉 |
| 危险确认弹窗 | 70 | `z-[70]` |
| Toast | 9999 | 永远最上层 |

禁止出现两个同级弹层叠加；抽屉内需要确认时，确认弹窗升到 70 并保留抽屉可见。

### 9.8 空态、错态、权限态

| 状态 | 必备内容 |
|------|----------|
| 空态 | 图标 + 一句说明 + 一个主操作（"新建"） |
| 错态 | 原因 + 重试按钮 +（可选）错误码小字 |
| 无权限 | 说明 + 申请入口，不显示灰色假数据 |
| 部分失败 | 局部错误块，其余区块照常展示 |

### 9.9 可访问性底线

- 正文对比度 ≥ 4.5:1，大字号（≥24px 或 ≥19px 粗体）≥ 3:1。
- 触摸目标 ≥ 44×44px（移动端）。
- 图标按钮必须有 `aria-label`；表单控件必须有关联 `<label>`；错误用 `aria-invalid` + `aria-describedby`。
- 状态不能只用颜色表达（状态点旁必须有文字）。
- 尊重 `prefers-reduced-motion: reduce`，关闭位移与循环动画。

---

## 10. 响应式

### 10.1 逐元素降级策略

| 元素 | Desktop ≥1280 | Tablet 768–1279 | Mobile <768 |
|------|---------------|-----------------|-------------|
| 侧边栏 | 展开 256 / 折叠 80 | 折叠 80 | 隐藏，底部导航 |
| KPI 行 | 8 列 | 4 列 | 2 列 |
| 筛选栏 | 横排 | 横排 | 纵向堆叠 `flex-col` |
| 卡片网格 | 3–4 列 | 2 列 | 1 列 |
| 能力卡片 | 4 列 | 2 列 | 1 列 |
| 图表区 | 不对称双栏 / 三栏 | 单栏堆叠 | 单栏堆叠 |
| 表格 | 完整 | 完整 | 横向滚动（`overflow-x-auto` + 首列 sticky） |
| 页面内边距 | `xl:px-8` | `md:px-6 md:py-5` | `px-4 py-4` |
| 玻璃面板内边距 | `p-6` | `p-6` | `p-5` |
| 抽屉 | 480px 右侧 | 480px 右侧 | 全屏（`w-full`） |

### 10.2 规则

| 级别 | 规则 |
|------|------|
| ✅ 必须 | 底部导航 `fixed bottom-0 h-14 md:hidden` |
| ✅ 必须 | 所有 Grid 有 `grid-cols-1` 兜底 |
| ✅ 必须 | 移动端触摸目标 ≥ 44px |
| ✅ 必须 | 关键操作在移动端必须仍可达（可收进"更多"，但不可删除） |
| 🚫 禁止 | 移动端保留 `hover:` 效果（用 `.disable-hover` 或 `@media (hover:hover)` 包裹） |
| 🚫 禁止 | 靠 CSS `scale` 缩小桌面版充当移动版 |

---

## 11. 实现约定

| 项 | 约定 |
|----|------|
| 样式方案 | Tailwind 工具类为主，禁止内联 `style`（图表/图谱/动态色值例外） |
| 令牌 | 一切颜色/圆角/阴影走变量（§附录 A/B） |
| 组件命名 | `SurfaceCard` / `StatCard` / `StatusDot` / `SectionLoader` / `EmptyState` / `DrawerSection` 等语义化命名 |
| 状态管理 | 组件自管交互状态，展示组件不直接发请求 |
| 文案 | 按钮用动词，错误说原因 + 下一步，不出现"出错了"这类无信息文案 |
| 禁止 | `!important`、`float`、魔法数字、色板外色值、超过 2 种字体 |

---

## 12. 交付自检清单

发布前逐条打勾：

- [ ] 颜色全部来自色板，无硬编码 hex
- [ ] 正文 14px，最小字 12px，字体族不超过 2 种
- [ ] 间距均为 4 的倍数，页面内边距符合档位
- [ ] 圆角只用 8/12/16/24/26/9999 六档，同类组件一致
- [ ] 阴影只用 L1–L7，弹层用 `shadow-2xl`
- [ ] 图标 24 viewBox / stroke 2 / currentColor，尺寸成阶梯
- [ ] 每个交互元素具备 default/hover/focus/active/disabled/loading/error
- [ ] 空态、错态、加载态三件套齐全
- [ ] z-index 符合层级表，无随意 999
- [ ] 四个断点下无横向溢出，表格可横向滚动
- [ ] 对比度达标，键盘可完整操作，图标有 aria-label
- [ ] 动效 ≤ 1.2s，且尊重 reduced-motion

---

## 13. Prompt Guide（给 AI 的生成指令）

### 13.1 推荐指令模板

```
按「智能中台UI设计规范」生成页面：
- 色彩：主色 #2563eb，中性 slate，页面底 #f8fafc，卡片白底 + border-slate-100 + shadow-sm
- 排版：Inter + PingFang SC，正文 text-sm，指标名 text-[11px] uppercase tracking-wider
- 布局：侧边栏 256px + 主区 max-w-[1880px]，卡片间距 gap-4，区块间距 mt-5
- 形状：按钮 rounded-xl，卡片 rounded-2xl，弹窗 rounded-[24px]，标签 rounded-full
- 状态：hover 150ms 变色，focus 蓝色 ring，disabled opacity-50，异步按钮带 Spinner
- 响应式：grid-cols-1 md:2 xl:4，移动端隐藏侧边栏改底部导航
```

### 13.2 组件级指令

- 工作台：`asymmetric 2-column grid (minmax(0,1.55fr) + 400px)`，左主区放 KPI 行 + 图表三栏，右侧放成熟度面板 + 快捷操作。
- 表单抽屉：右侧 480px 面板 + 半透明遮罩，头 `px-6 py-4` 配 `font-black` 标题，内容区 `bg-slate-50/60` 可滚动，底部 `justify-end gap-3` 按钮组；字段 = FormLabel（11px 大写字重 900）+ FormInput（`bg-slate-50 rounded-xl focus:border-blue-500`）。
- 删除确认：`z-[70]` 居中弹窗，`rounded-[24px]` + 深阴影，头部 rose-50 警示图标，正文 rose-50/70 警示条，底部 rose-600 危险按钮。
- 图表卡：`bg-white rounded-2xl p-6 shadow-sm border border-slate-100`，图表高 240–280px，Tooltip 用统一蓝色发光样式。

### 13.3 生成后自检指令

> 逐项核对：所有颜色是否在色板内；圆角是否只用六档；阴影是否只用七级；字号是否在层级表内；每个交互元素是否有过渡与焦点态；断点下是否溢出。

---

## 附录 A：设计令牌（CSS 变量）

```css
:root {
  /* 色彩 */
  --background: #f8fafc;
  --bg-workbench: #f6f9ff;
  --foreground: #0f172a;
  --card: #ffffff;
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --primary-foreground: #ffffff;
  --secondary: #64748b;
  --muted: #f1f5f9;
  --muted-foreground: #94a3b8;
  --accent: #0ea5e9;
  --border: #e2e8f0;
  --ring: rgba(37, 99, 235, 0.2);
  --success: #10b981;
  --warning: #f59e0b;
  --destructive: #ef4444;

  /* 圆角 */
  --radius-sm: 8px;
  --radius: 12px;
  --radius-card: 16px;
  --radius-lg: 24px;
  --radius-xl: 26px;

  /* 字体 */
  --font-sans: 'Inter', 'PingFang SC', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', ui-monospace, Menlo, Consolas, monospace;

  /* 阴影 */
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-md: 0 4px 12px rgba(15, 23, 42, 0.08);
  --shadow-lg: 0 8px 24px rgba(15, 23, 42, 0.12);
  --shadow-blue: 0 12px 32px rgba(37, 99, 235, 0.12);
  --shadow-xl: 0 16px 48px rgba(15, 23, 42, 0.16);
  --shadow-dialog: 0 24px 80px rgba(15, 23, 42, 0.18);

  /* 缓动 */
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
}
```

## 附录 B：Tailwind 配置片段

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      background: 'var(--background)',
      foreground: 'var(--foreground)',
      card: 'var(--card)',
      primary: { DEFAULT: 'var(--primary)', foreground: 'var(--primary-foreground)' },
      accent: { DEFAULT: 'var(--accent)' },
      border: 'var(--border)',
      ring: 'var(--ring)',
      success: 'var(--success)',
      warning: 'var(--warning)',
      destructive: 'var(--destructive)',
    },
    borderRadius: { md: '8px', xl: '12px', '2xl': '16px', '3xl': '24px' },
    fontFamily: { sans: ['Inter','PingFang SC','system-ui','sans-serif'], mono: ['JetBrains Mono','monospace'] },
    boxShadow: {
      sm: '0 1px 2px rgba(15,23,42,.04)',
      md: '0 4px 12px rgba(15,23,42,.08)',
      lg: '0 8px 24px rgba(15,23,42,.12)',
      blue: '0 12px 32px rgba(37,99,235,.12)',
      dialog: '0 24px 80px rgba(15,23,42,.18)',
    },
    transitionTimingFunction: { standard: 'cubic-bezier(.4,0,.2,1)' },
  },
}
```

## 附录 C：快速参考表

| 场景 | 关键类 |
|------|--------|
| 主按钮 | `px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors` |
| 次按钮 | `px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors` |
| 输入框 | `w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:border-blue-500 focus:bg-white transition-all` |
| 表单标签 | `text-xs font-black text-slate-500 uppercase` |
| 标准卡片 | `bg-white rounded-2xl p-6 shadow-sm border border-slate-100` |
| KPI 行 | `grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4` |
| 下划线 Tab | `border-b border-slate-200` + `border-b-2 border-blue-600 text-blue-600` |
| 胶囊 Tab | `bg-slate-100 p-1 rounded-xl` + `bg-white shadow-sm text-blue-600` |
| 表格 | `border border-slate-200 rounded-xl overflow-hidden` |
| 侧栏激活 | `bg-blue-600 text-white shadow-xl shadow-blue-200 rounded-xl` |
| 抽屉 | `fixed inset-0 z-50` + `bg-black/40 backdrop-blur-sm` + `right-0 shadow-2xl` |
| 危险弹窗 | `fixed inset-0 z-[70]` + `rounded-[24px] shadow-[0_24px_80px_rgba(15,23,42,0.18)]` |
| Toast 三态 | `bg-emerald-50/rose-50/blue-50` + 对应 `border-*-200 text-*-700` |
| 状态点 | `w-2 h-2 rounded-full` + `box-shadow: 0 0 8px <color>` |
| 进度条 | `h-2 rounded-full bg-slate-100` + 渐变填充 + 发光 |
| 空状态 | `flex flex-col items-center justify-center py-16 text-slate-400` |
| 区块加载 | `flex gap-2` + `h-3 w-3 rounded-full bg-sky-400 animate-bounce` |

---

*本规范为个人维护的设计契约，随实践迭代；修改令牌需同步更新附录 A/B/C 三处。*

