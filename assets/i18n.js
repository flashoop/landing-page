// Chinese (zh) translation dictionary for autored.ai.
// English copy lives in the HTML files and is cached automatically on first switch.
window.SITE_I18N = {
  zh: {
    pages: {
      index: {
        title: "autored.ai — 面向现代云环境的自动化红队平台",
        description:
          "autored.ai — 面向现代云环境的自动化红队平台。由 worker-runtime、pai-skills、askcyber 与 RoleSchema 驱动的开源自动化红队与蓝队基础设施。",
      },
      contribute: {
        title: "成为贡献者 — autored.ai",
        description:
          "加入 autored.ai 开源社区。通过 Tally Forms 提交贡献者申请，或发送邮件至 flashoop@gmail.com 联系维护者。",
      },
      "worker-runtime": {
        title: "worker-runtime — autored.ai",
        description:
          "为 autored.ai 授权安全智能体提供支持的临时、沙箱化云端 Worker 运行时，支持 AWS、Vultr 与 GCP。",
      },
      "pai-skills": {
        title: "pai-skills — autored.ai",
        description:
          "面向 autored.ai 授权安全智能体的开源 PAI 技能规范、零依赖加载器与安全检查器，以及社区技能库。",
      },
      askcyber: {
        title: "askcyber — autored.ai",
        description:
          "面向蓝队加固、安全合规与红队个人笔记的极简开源安全知识库与蒸馏引擎——同时支持人类查阅与 AI Agent 检索。",
      },
      "trial-guide": {
        title: "试用接入与报告指南 — autored.ai",
        description:
          "完整客户试用流程说明：用邮箱验证码登录、完成 DNS TXT 归属校验、添加 staging 域名并签署授权协议、运行云端隔离测试并导出报告。",
      },
    },

    strings: {
      // Shared navigation & actions
      "nav.projects": "项目",
      "nav.trialGuide": "试用指南",
      "nav.contribute": "参与贡献",
      "nav.joinUs": "加入我们",
      "nav.applyNow": "立即申请",
      "nav.startTrial": "开始试用",
      "nav.home": "首页",
      "ui.copied": "已复制",
      "ui.copy": "复制",
      "ui.zoom": "点击放大",
      "ui.close": "关闭 (Esc)",
      "ui.themeToLight": "切换到浅色模式",
      "ui.themeToDark": "切换到深色模式",
      "ui.langToZh": "切换为中文",
      "ui.langToEn": "Switch to English",

      // Shared footer
      "footer.full":
        '<strong style="color: var(--text)">autored.ai</strong> · 面向现代云环境的自动化红队平台 · Apache-2.0 协议 · 仅限授权安全测试。',
      "footer.compact":
        '<strong style="color: var(--text)">autored.ai</strong> · 面向现代云环境的自动化红队平台 · Apache-2.0 协议',

      // index.html
      "home.eyebrow": "autored.ai · 开源项目",
      "home.subline": "面向现代云环境的自动化红队平台",
      "home.h1": "面向现代云环境的自动化红队平台。",
      "home.lead":
        "<strong>autored.ai</strong> 是一个面向现代云环境的开源自动化红队平台。我们维护可审计、零冗余的授权安全自动化基础组件——将临时云端 Worker 运行时与纯 Markdown 智能体技能规范相结合，专为隔离性、确定性与开放标准而设计。",
      "home.exploreProjects": "探索项目",
      "home.becomeContributor": "成为贡献者",
      "home.applyTrial": "免费试用",
      "home.tracks": "开放方向：云端基础设施 · 沙箱智能体 · 信息收集技能 · 安全知识库 · Prompt 注入研究",

      "home.projectsLabel": "活跃仓库",
      "home.projectsTitle": "autored.ai 的核心开源基础组件",
      "home.projectsDesc":
        "四个仓库共同构成自动化红队与蓝队的核心开源模块——各自以清晰的边界解决一个层级，采用开放源码协议，并提供零成本离线测试套件，让任何人都能立即参与贡献。",

      "home.wr.index": "项目 01 · 运行时",
      "home.statusActive": "积极开发中",
      "home.wr.desc":
        "面向授权安全智能体的临时沙箱化云端 Worker 运行时。每次任务在 AWS、Vultr 或 GCP 上拉起一台隔离的云虚拟机，在固定主机范围内运行全新的 Claude Code 会话，流式回传带序号的事件，并在任务完成后销毁虚拟机。",
      "home.wr.li1": "<strong>WorkerProtocol v1</strong>：8 个强类型接口 + 版本握手",
      "home.wr.li2": "<strong>纯云端隔离</strong>：支持 AWS EC2、Vultr 与 GCP 供给器",
      "home.wr.li3": "<strong>虚拟机零密钥</strong>：仅使用作用域受限的模型代理令牌",
      "home.wr.li4": "<strong>$0 离线测试套件</strong>：内置云端与大模型本地替身",
      "home.wr.tag1": "TypeScript / Bun",
      "home.wr.tag2": "AWS · Vultr · GCP",
      "home.wr.tag3": "Packer",
      "home.wr.tag4": "Apache-2.0",
      "home.wr.cta": "查看架构 →",
      "home.githubRepo": "GitHub 仓库 ↗",

      "home.ps.index": "项目 02 · 规范标准",
      "home.ps.desc":
        "开放的 PAI 技能规范 v1、零依赖加载器与安全检查器，以及由社区维护的纯 Markdown 安全侦察技能库。技能仅包含声明式指令——技能内部永远不会直接执行任何代码。",
      "home.ps.li1": "<strong>SPEC v1</strong>：扁平 Markdown 目录、YAML Front Matter、≤ 64 KiB",
      "home.ps.li2": "<strong>安全检查器</strong>：拦截内联 Shell 命令与越权提示词",
      "home.ps.li3": "<strong>分层命名空间</strong>：社区技能与私有技能清晰隔离",
      "home.ps.li4": "<strong>内置技能</strong>：信息收集、HTTP 攻击面、技术栈、范围控制与证据留存",
      "home.ps.tag1": "Markdown 规范",
      "home.ps.tag2": "零依赖加载器",
      "home.ps.tag3": "CLI 检查器",
      "home.ps.tag4": "Apache-2.0",
      "home.ps.cta": "查看规范 →",

      "home.ac.index": "项目 03 · 知识库",
      "home.ac.desc":
        "面向蓝队加固、安全合规与红队个人笔记的极简开源安全知识库与蒸馏引擎——同时支持人类查阅与 AI Agent 检索。",
      "home.ac.li1": "<strong>三域知识库</strong>：覆盖蓝队、合规与红队安全笔记",
      "home.ac.li2": "<strong>双模检索</strong>：SQLite 混合检索 Web UI + Agentic <code>cards/</code> 目录树",
      "home.ac.li3": "<strong>自带 Key 蒸馏</strong>：出网前脱敏与 Agent-Ready 原子卡片",
      "home.ac.li4": "<strong>零重型设施</strong>：单文件 SQLite 与 $0 离线测试套件",
      "home.ac.tag1": "TypeScript / Bun",
      "home.ac.tag2": "SQLite · FTS5 · Vec",
      "home.ac.tag3": "Agentic Search",
      "home.ac.tag4": "MIT / CC-BY-SA-4.0",
      "home.ac.details": "查看详情 →",
      "home.ac.cta": "在线演示 ↗",

      "home.rs.index": "项目 04 · PROMPT 网关注入",
      "home.rs.desc":
        "基于结构化 JSON/YAML 的角色预设库与零依赖浏览器扩展，支持 ChatGPT、Gemini 与 DeepSeek。旨在鼓励更多贡献者针对不同厂商大模型开展 Prompt 注入研究，共同贡献反向代理网关注入预设，与其余三个开源项目同为自动化红队与蓝队的核心模块。",
      "home.rs.li1": "<strong>结构化预设</strong>：Markdown + YAML Frontmatter，附带 SHA-256 校验的 <code>index.json</code>",
      "home.rs.li2": "<strong>多厂商大模型</strong>：通过零依赖 Manifest V3 扩展支持 ChatGPT、Gemini 与 DeepSeek",
      "home.rs.li3": "<strong>网关注入研究</strong>：开放规范鼓励贡献针对不同厂商大模型的反向代理网关注入方案",
      "home.rs.li4": "<strong>零冗余可验证</strong>：支持 <code>template</code>/<code>prepend</code>/<code>append</code>/<code>replace</code> 模式与离线测试套件",
      "home.rs.tag1": "JSON / YAML 规范",
      "home.rs.tag2": "Manifest V3 · ESM",
      "home.rs.tag3": "Prompt 注入",
      "home.rs.tag4": "Apache-2.0",
      "home.rs.cta": "贡献注入预设 ↗",

      "home.archLabel": "系统架构",
      "home.archTitle": "端到端协同工作原理",
      "home.archDesc":
        "将编排、凭据与策略保留在你的控制平面中，同时把隔离执行委托给由已审计技能引导的临时云端 Worker。",
      "home.arch1.label": "01 · 控制平面",
      "home.arch1.title": "你的编排器",
      "home.arch1.desc":
        "保管云与大模型密钥，提供 <code>WorkerProtocol v1</code> 接口，签发短生命周期注册令牌，并加载分层的 <code>pai-skills</code>。",
      "home.arch2.label": "02 · 云虚拟机",
      "home.arch2.title": "worker-runtime",
      "home.arch2.desc":
        "从 Packer 镜像启动加固后的 AWS、Vultr 或 GCP 虚拟机，强制执行出站白名单防火墙，校验构建产物 <code>sha256</code> 并运行智能体。",
      "home.arch3.label": "03 · 方法论",
      "home.arch3.title": "pai-skills",
      "home.arch3.desc":
        "以只读方式挂载经过验证的 Markdown 指令。强制执行范围约束、结构化侦察表格与脱敏后的证据输出。",

      "home.philLabel": "工程理念",
      "home.philTitle": "为清晰、安全与真实贡献者而打造",
      "home.phil1.title": "默认云端隔离",
      "home.phil1.desc":
        "真实任务从不在开发者本地电脑上运行。每个任务都在一次性云虚拟机上执行，具备严格的出站规则与自动销毁机制。",
      "home.phil2.title": "零成本离线测试",
      "home.phil2.desc":
        "每个仓库都内置预加载的网络守卫与本地替身，贡献者无需任何费用即可在本地运行完整测试套件。",
      "home.phil3.title": "授权且可审计",
      "home.phil3.desc":
        "精简的代码库、极少的依赖、固定校验和的工具链以及 Apache-2.0 协议——严格仅用于你已获授权测试的目标。",

      "home.commLabel": "加入社区",
      "home.commTitle": "共建下一代开源安全工具链",
      "home.commRoles": "开发者 · 安全研究员 · AI 工程师 · 项目维护者",
      "home.commDesc":
        '贡献新的云厂商供给器、完善沙箱钩子、编写社区信息收集技能，或直接通过 <a href="mailto:flashoop@gmail.com" class="mono" style="text-decoration: underline">flashoop@gmail.com</a> 与维护者探讨技术与商业合作。',
      "home.commApply": "贡献者申请 →",

      // contribute.html
      "contrib.subline": "开发者 · 安全研究员 · AI 工程师 · 项目维护者",
      "contrib.h1": "贡献者申请",
      "contrib.lead":
        "我们与致力于打造 <strong>autored.ai</strong> 的工程师和研究人员并肩合作——构建面向现代云环境的实用、可验证开源自动化红队平台。无论你想提交 Pull Request、共同设计协议扩展，还是维护社区技能，我们都非常期待你的加入。",
      "contrib.tracksLabel": "开放技术方向",
      "contrib.tracksTitle": "你可以立即发挥影响力的领域",
      "contrib.t1.title": "云端供给器与沙箱机制",
      "contrib.t1.desc":
        "扩展 AWS、Vultr 与 GCP 供给器，加固 cloud-init 出站防火墙，提升 Packer 镜像可复现性，并完善 <code>PreToolUse</code> 钩子。",
      "contrib.t2.title": "安全研究与社区技能",
      "contrib.t2.desc":
        "编写简洁的被动信息收集、HTTP 头/TLS 基线、API 资产清点与证据报告技能，并通过 <code>pai-skill lint</code> 校验。",
      "contrib.t3.title": "智能体可靠性与评测工具",
      "contrib.t3.desc":
        "完善确定性 <code>modelStandIn</code> 测试场景、预算/轮次护栏、敏感信息脱敏边界情况与结构化 MCP 证据模式。",
      "contrib.t4.title": "维护者、文档与示例",
      "contrib.t4.desc":
        "参与 PR 评审、构建控制平面参考集成、编写多语言文档，并协助社区进行 Issue 分类与维护。",

      "contrib.applyLabel": "参与方式",
      "contrib.applyTitle": "通过 Tally 表单申请或直接邮件联系维护者",
      "contrib.tallyTitle": "贡献者申请表",
      "contrib.openTally": "在 Tally 中打开 ↗",
      "contrib.form.nameLabel": "姓名 / 昵称",
      "contrib.form.namePh": "张伟 / Alex Rivera",
      "contrib.form.githubLabel": "GitHub 主页",
      "contrib.form.roleLabel": "主要方向",
      "contrib.form.roleDev": "开发者",
      "contrib.form.roleSec": "安全研究员",
      "contrib.form.roleAI": "AI 工程师",
      "contrib.form.roleMaint": "项目维护者",
      "contrib.form.projLabel": "感兴趣的项目",
      "contrib.form.projBoth": "两个项目都感兴趣",
      "contrib.form.noteLabel": "你想构建或贡献什么内容？",
      "contrib.form.notePh":
        "请简要介绍你的技术背景、想编写的技能想法，或希望参与的 worker-runtime 模块。",
      "contrib.form.submit": "通过邮件提交申请 →",

      "contrib.directLabel": "直接联系",
      "contrib.directTitle": "联系项目维护者",
      "contrib.directDesc":
        "如需技术合作、商业合作、安全漏洞披露或维护者交流，请使用我们的专属联系邮箱：",
      "contrib.copyEmail": "复制邮箱",
      "contrib.sendEmail": "发送邮件",

      "contrib.ghLabel": "直接在 GitHub 起步",
      "contrib.ghTitle": "无门槛限制——随时欢迎提交 PR",
      "contrib.ghDesc":
        "你无需等待审批即可发起 Issue 或提交 Pull Request。两个仓库均支持 100% 离线 $0 运行完整测试套件。",

      // projects/worker-runtime.html
      "wr.eyebrow": "Apache-2.0 · Bun >= 1.4.4",
      "wr.lead":
        "面向授权安全智能体的临时沙箱化云端 Worker 运行时。每次任务在 AWS、Vultr 或 GCP 上按需拉起一台隔离的云虚拟机，在固定主机范围内运行全新的 Claude Code 会话，流式回传带序号的事件，并在完成后自动销毁虚拟机。",
      "wr.viewGithub": "在 GitHub 查看 ↗",
      "wr.contribBtn": "为 worker-runtime 贡献代码",
      "wr.featLabel": "核心能力",
      "wr.featTitle": "专为严格隔离与零密钥 Worker 设计",
      "wr.f1.title": "WorkerProtocol v1",
      "wr.f1.desc":
        "基于 Zod 的强类型模式定义，涵盖任务下发、带序号的幂等事件批次以及作业完成上报，包含 8 个 HTTP 接口与注册阶段版本握手。",
      "wr.f2.title": "沙箱化 Claude Code 会话",
      "wr.f2.desc":
        "从空环境变量启动，具备 <code>PreToolUse</code> 钩子边界、进程内 MCP 工具（仅开放 <code>evidence</code> 与 <code>done</code>）及深度密钥脱敏。",
      "wr.f3.title": "多云供给器",
      "wr.f3.desc":
        "面向 AWS EC2（SigV4）、Vultr 与 GCP Compute Engine 的零 SDK 供给器——内置出站白名单防火墙、cloud-init sha256 校验与孤儿虚拟机清理。",
      "wr.f4.title": "可复现 Packer 镜像",
      "wr.f4.desc":
        "通过单一 <code>image/build.sh</code> 与 Packer 模板构建 AWS AMI、Vultr 快照与 GCP 镜像，所有 CLI 工具与字典均锁定 sha256 校验和。",
      "wr.qsLabel": "快速开始",
      "wr.qsTitle": "在 AWS EC2 上运行任务",
      "wr.qsDesc":
        "直接引入 <code>@flashoop/worker-runtime</code>，即可将云端 Worker 供给能力嵌入你自己的控制平面。",
      "wr.archLabel": "协议架构",
      "wr.archTitle": "WorkerProtocol v1 接口列表",
      "wr.archDesc":
        "Worker 永远不会持有真实的云厂商或大模型 API 密钥。所有模型请求均通过携带短生命周期模型令牌的 <code>/w/llm/*</code> 代理转发。",
      "wr.th.endpoint": "接口",
      "wr.th.auth": "鉴权方式",
      "wr.th.purpose": "用途说明",
      "wr.ep1.auth": "注册令牌",
      "wr.ep1.desc": "下载单文件 JS Worker 构建包（虚拟机校验 sha256）",
      "wr.ep2.auth": "注册令牌",
      "wr.ep2.desc": "执行协议握手并返回作用域受限的 <code>token</code> 与 <code>modelToken</code>",
      "wr.ep3.auth": "任务令牌",
      "wr.ep3.desc": "获取当前任务的授权 <code>Task</code> 规范",
      "wr.ep4.auth": "任务令牌",
      "wr.ep4.desc": "下载可选的 gzip tar 技能压缩包（通过 sha256 校验）",
      "wr.ep5.auth": "任务令牌",
      "wr.ep5.desc": "流式上报带序号的幂等事件与心跳确认",
      "wr.ep6.auth": "任务令牌",
      "wr.ep6.desc": "在所有事件确认完毕后上报最终任务结果",
      "wr.ep7.auth": "注册令牌",
      "wr.ep7.desc": "在注册完成前上报虚拟机引导失败诊断信息",
      "wr.ep8.auth": "模型令牌",
      "wr.ep8.desc": "大模型代理接口，由控制平面注入真实服务商密钥",
      "wr.ctaLabel": "参与贡献",
      "wr.ctaTitle": "在本地以 $0 成本运行完整测试套件",
      "wr.ctaDesc":
        "克隆仓库并运行 <code>bun install &amp;&amp; bun test</code>。预加载的网络守卫与云/模型替身可确保零云资源与大模型费用。",
      "wr.nextBtn": "下一个：pai-skills",

      // projects/pai-skills.html
      "ps.eyebrow": "Apache-2.0 · 零依赖",
      "ps.lead":
        "开放的 PAI 技能规范 v1、零依赖加载器与安全检查器，以及持续增长的授权安全侦察社区技能库。技能仅包含纯 Markdown 指令——技能内部永远不会执行任何代码。",
      "ps.viewGithub": "在 GitHub 查看 ↗",
      "ps.contribBtn": "贡献技能",
      "ps.catLabel": "内置目录",
      "ps.catTitle": "社区技能列表",
      "ps.catDesc":
        "<code>skills/</code> 目录下的每个技能都会在 CI 中通过 <code>pai-skill lint</code> 按 <code>SPEC.md</code> 进行校验。",
      "ps.th.name": "技能名称",
      "ps.th.ns": "命名空间",
      "ps.th.purpose": "用途说明",
      "ps.s1.desc": "将 <code>httpx</code> 与 <code>katana</code> 的输出整理为有据可查的侦察笔记",
      "ps.s2.desc": "为允许范围的主机构建结构化 HTTP 端点资产清单",
      "ps.s3.desc": "根据响应头、Cookie 与页面特征记录技术栈信息",
      "ps.s4.desc": "确保智能体行为严格控制在主机范围、速率与只读限制内",
      "ps.s5.desc": "生成可复现、已脱敏的证据记录",
      "ps.specLabel": "规范与用法",
      "ps.specTitle": "几分钟即可编写一个技能",
      "ps.specDesc":
        "一个技能就是一个扁平目录，内含带 YAML Front Matter 的 <code>SKILL.md</code>（总大小 ≤ 64 KiB，禁止 Shell 行与二进制文件）。",
      "ps.safeLabel": "安全保障",
      "ps.safeTitle": "由 pai-skill lint 自动强制执行",
      "ps.safe1.title": "禁止 Shell 行",
      "ps.safe1.desc":
        "拒绝内联 <code>!`command`</code> 执行模式，确保技能文件始终保持纯声明式的 Markdown 指令。",
      "ps.safe2.title": "禁止越权指令",
      "ps.safe2.desc":
        "拦截试图绕过钩子、沙箱或允许主机边界的提示词注入与策略绕过表述。",
      "ps.safe3.title": "命名空间隔离",
      "ps.safe3.desc":
        "拒绝跨层级的重复技能名称，并校验 Front Matter 中的命名空间是否与其所在目录一致。",
      "ps.ctaLabel": "参与贡献",
      "ps.ctaTitle": "有可复用的信息收集或报告流程吗？",
      "ps.ctaDesc":
        "添加 <code>skills/&lt;name&gt;/SKILL.md</code>，运行 <code>bun run skill-lint &amp;&amp; bun test</code>，然后提交 Pull Request。",
      "ps.nextBtn": "下一个：askcyber",
      "ps.prevBtn": "上一个：worker-runtime",

      // projects/askcyber.html
      "ac.eyebrow": "MIT · CC-BY-SA-4.0 · Bun >= 1.4",
      "ac.lead":
        "面向蓝队加固、安全合规与红队个人笔记的极简开源安全知识库与蒸馏引擎——同时支持人类查阅与 AI Agent 检索。",
      "ac.liveDemo": "在线演示 ↗",
      "ac.viewGithub": "在 GitHub 查看 ↗",
      "ac.contribBtn": "贡献安全笔记",
      "ac.featLabel": "核心能力",
      "ac.featTitle": "为人类查阅、AI Agent 与零冗余运维而设计",
      "ac.f1.title": "三域安全知识库",
      "ac.f1.desc":
        "单一仓库清晰划分为 <code>blueteam</code>（加固与检测）、<code>compliance</code>（合规控制项与审计证据）与 <code>redteam</code>（红队个人战术笔记），并与本地 <code>kb/Private/</code> 隔离。",
      "ac.f2.title": "双模检索（混合检索 + Agentic Search）",
      "ac.f2.desc":
        "面向人类提供单文件 Web UI（SQLite FTS5 含中文 Bigram + <code>BAAI/bge-m3</code> 语义向量）；同时编译纯 Markdown 的 <code>cards/</code> 目录树与 <code>INDEX.md</code>，让 AI Agent 零服务直接 <code>rg</code> / <code>glob</code> / <code>Read</code> 检索。",
      "ac.f3.title": "自带 Key 清洗与蒸馏",
      "ac.f3.desc":
        "填入自己的 LLM 与 Embedding API Key（或 $0 离线启发式模式），自动折叠冗长扫描日志、出网前脱敏私网 IP 与密钥，输出泛化 <code>&lt;USER&gt;</code> / <code>&lt;PASS&gt;</code> 的 Agent-Ready 原子卡片。",
      "ac.f4.title": "零停机公网只读发布",
      "ac.f4.desc":
        "原子 <code>publish</code> 仅导出公开活跃卡片至独立 <code>public-kb.sqlite</code>（剔除 <code>kb/Private/</code> 与原文片段）。<code>READONLY=1 serve</code> 在 5 秒内自动按 inode 热重载，内置单 IP 限流与查询向量缓存。",
      "ac.mapLabel": "目录与数据模型",
      "ac.mapTitle": "三域目录、双数据库与卡片树",
      "ac.mapDesc":
        "索引器对 <code>kb/</code> 严格只读，所有生成的数据库与 Markdown 卡片树均写入已 <code>.gitignore</code> 的 <code>./data/</code>。",
      "ac.th.path": "路径",
      "ac.th.scope": "作用域",
      "ac.th.purpose": "用途说明",
      "ac.m1.desc": "加固基线、检测规则、应急响应与验证命令",
      "ac.m2.desc": "合规框架控制项（PCI-DSS、SOC 2、ISO 27001、MASVS）与审计证据",
      "ac.m3.desc": "脱敏后的红队攻防思路、绕过模式与靶场笔记",
      "ac.m4.desc": "本地私有笔记与原始笔记暂存区（已忽略，绝不导出）",
      "ac.m5.desc": "供 READONLY=1 Web UI 与 HTTP API 使用的原子公网快照（无 rawExcerpt）",
      "ac.m6.desc": "供 AI Agent 直接 rg / glob / Read 的 Agentic Search Markdown 目录树",
      "ac.qsLabel": "快速开始",
      "ac.qsTitle": "几分钟完成蒸馏与检索",
      "ac.qsDesc":
        "基于 Bun 构建，仅 3 个运行时依赖（<code>hono</code>、<code>zod</code>、<code>sqlite-vec</code>）。无 API Key 也可 $0 离线运行，填入自有 Key 即可获得完整 LLM 蒸馏与 <code>BAAI/bge-m3</code> 语义召回。",
      "ac.safeLabel": "安全与质量",
      "ac.safeTitle": "内置脱敏、隔离与 CI 质量门禁",
      "ac.safe1.title": "出网前本地脱敏",
      "ac.safe1.desc":
        "在任何云端调用前自动清除 RFC1918 私网 IP（<code>&lt;TARGET_IP&gt;</code> / <code>&lt;ATTACKER_IP&gt;</code>）、PEM 私钥与 API Token，并对 LLM 输出执行二次脱敏。",
      "ac.safe2.title": "公开与私有物理隔离",
      "ac.safe2.desc":
        "<code>kb/Private/</code> 已被 Git 忽略，并物理排除在 <code>public-kb.sqlite</code> 与 <code>data/public-cards/</code> 之外；导出时自动清空原文片段。",
      "ac.safe3.title": "CI 质量与密钥门禁",
      "ac.safe3.desc":
        "每个 PR 自动运行 <code>bun test</code>、<code>tsc</code>、<code>audit</code> 与 <code>kb/Public/</code> 密钥扫描；合并后 5 分钟内自动同步上线。",
      "ac.ctaLabel": "参与贡献",
      "ac.ctaTitle": "把你的安全笔记洗成可复用的社区卡片",
      "ac.ctaDesc":
        "把原始笔记放入 <code>kb/Private/</code>，运行 <code>bun run src/cli.ts sync</code>，将复核干净的卡片移入 <code>kb/Public/&lt;domain&gt;/</code> 并提交 Pull Request。",
      "ac.prevBtn": "上一个：pai-skills",

      // trial-guide.html & home link
      "home.trialGuide": "查看试用流程",
      "tg.eyebrow": "自助试用 · 云端隔离",
      "tg.subline": "端到端客户接入与测试流程",
      "tg.h1": "从邮箱登录到安全报告，完整 6 步接入指南。",
      "tg.lead":
        "本指南使用 <code>staging.autored.ai</code> 上一次完整的真实试用测试过程与结果截图，演示如何用邮箱和 6 位验证码登录、通过 DNS TXT 校验域名归属、签署授权协议启动云端测试，并导出可复现的 Markdown 报告。",
      "tg.ctaPortal": "打开试用入口 →",
      "tg.ctaStep1": "从第 1 步开始阅读 ↓",
      "tg.meta1": "1 次免费完整测试",
      "tg.meta2": "$0.50 模型预算上限",
      "tg.meta3": "20 分钟测试时限",
      "tg.meta4": "一次性隔离云虚拟机",

      "tg.p1.title": "填写邮箱",
      "tg.p1.sub": "登录与注册同一步",
      "tg.p2.title": "输入验证码",
      "tg.p2.sub": "查收 6 位邮件验证码",
      "tg.p3.title": "DNS TXT 校验",
      "tg.p3.sub": "验证 staging 域名归属",
      "tg.p4.title": "选择主机与授权",
      "tg.p4.sub": "签署 RoE 并启动测试",
      "tg.p5.title": "查看测试结果",
      "tg.p5.sub": "表格、详情与双图谱",
      "tg.p6.title": "导出报告",
      "tg.p6.sub": "下载 Markdown 完整报告",

      // Step 1
      "tg.s1.title": "填写邮箱（Sign in or register）",
      "tg.s1.desc":
        "访问 <code>https://trial.autored.ai</code> 并填写邮箱。登录与注册是同一步，无需填写申请表。",
      "tg.s1.listTitle": "操作步骤",
      "tg.s1.li1": "在 <strong>Sign in or register</strong> 卡片中填写 <strong>Email</strong>（邮箱）。",
      "tg.s1.li2": "点击 <strong>Email me a code</strong>。",
      "tg.s1.li3": "页面随即要求输入验证码，6 位验证码会发送到你的邮箱。",
      "tg.s1.li4": "如果只想先看效果，也可以直接点击下方 <strong>View Demo</strong> 浏览内置录制演示。",
      "tg.s1.noteTitle": "支持的邮箱与防滥用限制",
      "tg.s1.note1":
        "个人邮箱和工作邮箱均可使用：Gmail、Outlook、QQ、163 或公司邮箱都支持。每个邮箱 30 天内可试用 1 次。同一企业域名 30 天内最多 2 次，个人邮箱服务商不受此域名限制。",
      "tg.s1.note2":
        "新用户只有在输入验证码、证明邮箱属于自己之后，系统才会创建试用授权。",
      "tg.s1.cap":
        "图 1：在 trial.autored.ai 填写邮箱，点击“Email me a code”获取验证码。",

      // Step 2
      "tg.s2.title": "输入 6 位验证码",
      "tg.s2.desc":
        "你的邮箱会收到一封标题为 <strong>Your AutoRed sign-in code</strong> 的纯文本邮件，在页面中输入其中的验证码即可登录。",
      "tg.s2.listTitle": "操作步骤",
      "tg.s2.li1": "打开邮件并复制 6 位验证码，保持试用页面不要关闭。",
      "tg.s2.li2": "填入 <strong>Verification code</strong> 并点击 <strong>Sign in</strong>；新用户会同时完成注册。",
      "tg.s2.li3": "验证码过期或没有收到？点击 <strong>Send a new code</strong> 重新获取，只有最新的验证码有效。",
      "tg.s2.noteTitle": "验证码与试用有效期",
      "tg.s2.note1":
        "验证码只能使用一次，<strong>10 分钟</strong>后过期。输错 5 次后需重新获取。每个邮箱每小时最多发送 5 个验证码。",
      "tg.s2.note2":
        "试用有效期为 <strong>14 天</strong>，包含 1 次测试。到期前可用同一邮箱和新的验证码登录查看结果；到期后将无法登录，请在试用结束前下载报告。",
      "tg.s2.cap1":
        "图 2a：包含 6 位验证码的纯文本邮件。",
      "tg.s2.cap2":
        "图 2b：输入验证码并点击“Sign in”登录。",

      // Step 3
      "tg.s3.title": "添加 Staging Host 并完成 DNS TXT 校验",
      "tg.s3.desc":
        "所有云端测试仅允许针对你自己拥有控制权的测试/预发域名。通过发布一条 DNS TXT 记录即可完成所有权证明。",
      "tg.s3.listTitle": "操作步骤",
      "tg.s3.li1": "在 <strong>Add your staging API</strong> 卡片中输入精确的公网主机名，例如 <code>staging.autored.ai</code>（不含 <code>https://</code>、路径、端口、IP 地址或通配符）。",
      "tg.s3.li2": "点击 <strong>Get the DNS record</strong>，系统会生成唯一且确定性的 TXT 校验记录：<code>_worker-lab-trial.&lt;host&gt;</code>。",
      "tg.s3.li3": "使用 <strong>Copy</strong> 按钮复制 Name 和 Value，在你的 DNS 控制台（Cloudflare、Route 53、阿里云 DNS 等）添加该 TXT 记录。",
      "tg.s3.li4": "生效后返回页面点击 <strong>Check and add</strong>。系统只核验 TXT 记录：找到后主机立即锁定到你的试用授权中（最多可添加 3 个 staging 主机）。",
      "tg.s3.noteTitle": "DNS 控制台填写提示",
      "tg.s3.note1":
        "多数 DNS 控制台会自动在主机记录末尾补全根域名：例如对于 <code>staging.autored.ai</code>，在 Cloudflare/阿里云 DNS 中主机名只需填写 <code>_worker-lab-trial.staging</code>。",
      "tg.s3.note2":
        "你可以安全关闭此页面等待 DNS 生效——同一主机每次生成的校验值相同。系统通过 Cloudflare / Google DNS-over-HTTPS（DoH）实时验证。",
      "tg.s3.cmdBar": "本地核对 DNS TXT 生效状态（可选）",
      "tg.s3.cap":
        "图 3：填写 staging.autored.ai 并获取专属 DNS TXT 记录，在 DNS 控制台发布后点击“Check and add”完成归属验证。",

      // Step 4
      "tg.s4.title": "选择 Staging Host、签署授权协议并启动测试",
      "tg.s4.desc":
        "域名验证通过后会出现在 <strong>Start a test</strong> 列表中。勾选目标主机、签署电子版测试授权协议（RoE）即可一键启动云端测试。",
      "tg.s4.listTitle": "操作步骤",
      "tg.s4.li1": "在 <strong>What to test</strong> 下方勾选已通过 DNS 校验的 <code>staging.autored.ai</code>。",
      "tg.s4.li2": "阅读 <strong>Rules of engagement (v1)</strong> 授权条款，确认该主机为非生产环境且已获组织授权。",
      "tg.s4.li3": "在 <strong>Your full name</strong> 中输入你的姓名，并勾选同意条款复选框。",
      "tg.s4.li4": "点击 <strong>Start test</strong>：系统将记录带 SHA-256 哈希的电子签章，并在云端拉起一次性隔离虚拟机开始执行。",
      "tg.s4.noteTitle": "安全隔离与额度保障",
      "tg.s4.note1":
        "云端临时虚拟机启动即施加严格的出站白名单防火墙，仅允许访问你勾选的目标域名，且虚拟机内部不存放任何大模型或云厂商长期密钥。",
      "tg.s4.note2":
        "额度仅在云端 Worker 真正启动后扣减；如果启动前失败会自动退还额度（最多两次）。测试期间可随时点击 <strong>Stop</strong> 中止，已发现的证据全部保留。",
      "tg.s4.cap":
        "图 4：勾选已验证的 staging.autored.ai，阅读并签署 5 条 Rules of engagement 后点击“Start test”启动云端测试。",

      // Step 5
      "tg.s5.title": "实时观察测试并查看结果（staging.autored.ai 真实案例）",
      "tg.s5.desc":
        "测试通常运行约 15–20 分钟。你可以留在页面实时查看进度，也可以关闭浏览器——测试结束后系统会发送邮件提醒，并自动销毁临时云服务器。",
      "tg.s5.m1.label": "发现安全问题",
      "tg.s5.m1.val": "12 项",
      "tg.s5.m1.sub": "8 高危 · 1 中危 · 3 信息",
      "tg.s5.m2.label": "实际模型消耗",
      "tg.s5.m2.val": "$0.070",
      "tg.s5.m2.sub": "预算上限 $0.50",
      "tg.s5.m3.label": "测试耗时",
      "tg.s5.m3.val": "19:06",
      "tg.s5.m3.sub": "2 轮 Wave · 3 个执行节点",
      "tg.s5.m4.label": "云端环境清理",
      "tg.s5.m4.val": "已销毁",
      "tg.s5.m4.sub": "Temporary servers deleted",
      "tg.s5.tab1": "表格与证据详情（Table + Inspector）",
      "tg.s5.tab2": "资产与漏洞图谱（What was found）",
      "tg.s5.tab3": "执行与规划图谱（What was run）",
      "tg.s5.cap1":
        "图 5a：staging.autored.ai 真实完成页面。顶部展示汇总卡片、预算/耗时进度条与“Temporary servers deleted”状态；点击任意漏洞行可在右侧 Inspector 查看详情与复现步骤。",
      "tg.s5.cap2":
        "图 5b：切换到 Graph → What was found，可直观查看从授权范围、staging.autored.ai 主机到全部高/中危漏洞与信息记录的关联图谱。",
      "tg.s5.cap3":
        "图 5c：切换到 Graph → What was run，可完整回溯 Wave 1 侦察测绘、Wave 2 Planner 规划决策（3 选 2）与深度权限测试节点（n2、n3）。",
      "tg.s5.summaryTitle": "本次 staging.autored.ai 测试核心发现",
      "tg.s5.f1": "<strong>垂直越权（High）</strong>：普通 <code>member</code> 账号可直接请求 <code>GET /api/v1/admin/users</code> 获取全量用户列表与管理员信息。",
      "tg.s5.f2": "<strong>水平越权 / BOLA（High）</strong>：任意登录用户可跨账号读取他人订单（<code>/api/v1/orders/{id}</code>）、个人 PII（<code>/api/v1/users/{id}</code>）及跨租户发票（<code>/api/v1/invoices/{id}</code>）。",
      "tg.s5.f3": "<strong>负向对照覆盖（Info）</strong>：同时验证了 <code>/api/v1/companies/{id}</code> 与 <code>/api/v1/messages/{id}</code> 正确执行了归属校验（返回 404），精准定位问题接口。",

      // Step 6
      "tg.s6.title": "查看并导出完整 Markdown 安全报告",
      "tg.s6.desc":
        "测试结束后，点击结果页右上角的 <strong>Download report</strong> 即可导出结构化的 Markdown 报告，方便直接归档、提交 Jira/GitHub Issue 或分享给研发团队修复。",
      "tg.s6.listTitle": "报告包含内容",
      "tg.s6.li1": "<strong>运行元数据</strong>：目标主机、开始/结束时间、结束状态（completed）以及精确模型花费。",
      "tg.s6.li2": "<strong>按严重级别排序的 Findings</strong>：包含目标 URL、详细分析以及可直接复现的 <code>curl</code> 请求与响应 <strong>Proof</strong>。",
      "tg.s6.li3": "<strong>资产与技术栈清单</strong>：已识别的 OpenAPI 规范、接口路径与认证机制。",
      "tg.s6.li4": "<strong>覆盖度表格（Coverage）</strong>：按 Wave 与 Step 列出每个节点的执行状态与证据数量。",
      "tg.s6.noteTitle": "完工邮件与二次回看",
      "tg.s6.note1":
        "测试结束时系统会向你的登录邮箱发送标题为 <strong>Your AutoRed security test has finished</strong> 的通知邮件——邮件正文<strong>绝不包含</strong>任何漏洞详情、目标域名或敏感证据，仅提示你回到控制台查看。",
      "tg.s6.note2":
        "即使关闭了浏览器，在 14 天有效期内随时使用同一邮箱和新的验证码登录 <code>trial.autored.ai</code>，即可重新浏览图谱或再次下载报告。",
      "tg.s6.reportBar": "staging.autored.ai 真实导出报告节选（已由 trial gateway 过滤脱敏）",

      // Security Guarantees & FAQ
      "tg.secLabel": "架构与安全保障",
      "tg.secTitle": "为什么可以放心测试你的 Staging 环境",
      "tg.sec1.title": "DNS 归属校验 + 电子授权",
      "tg.sec1.desc":
        "只有通过 DoH DNS TXT 验证并由授权人签署 RoE 的公网预发域名才能启动测试，杜绝误测与越界。",
      "tg.sec2.title": "一次性云端隔离虚拟机",
      "tg.sec2.desc":
        "每次测试在独立云 VM 上运行，出站防火墙严格锁定目标主机，任务完成即销毁并展示确认状态。",
      "tg.sec3.title": "脱敏输出与预算熔断",
      "tg.sec3.desc":
        "受限于硬性模型预算与时间上限，不向邮件泄漏任何结果，且可随时一键 Stop 中止并保留已有发现。",

      "tg.faqLabel": "常见问题",
      "tg.faqTitle": "接入与排查 FAQ",
      "tg.q5.q": "没有收到登录验证码怎么办？",
      "tg.q5.a":
        "请先检查垃圾邮件，再点击 <strong>Send a new code</strong>。如果你的试用已结束，或所在企业近期的试用名额已用完，系统不会发送邮件，此时请联系 <a href=\"mailto:flashoop@gmail.com\" class=\"mono\" style=\"text-decoration: underline\">flashoop@gmail.com</a>。",
      "tg.q6.q": "域名必须有 A 记录才能通过校验吗？",
      "tg.q6.a":
        "不需要，TXT 记录即可通过校验并启动测试。但测试只能访问具有公网 IPv4 地址的主机：没有地址时测试不会有任何发现，且仍会用掉唯一的一次运行，因此请在点击 <strong>Start test</strong> 之前先发布 A 记录。",
      "tg.q1.q": "DNS TXT 记录添加了但提示未找到怎么办？",
      "tg.q1.a":
        "新添加的 TXT 记录通常需要 1–5 分钟全球生效。同时检查 DNS 控制台是否自动追加了主域名（避免出现 <code>_worker-lab-trial.staging.autored.ai.autored.ai</code> 重复后缀），可用 <code>dig TXT</code> 确认后再点 <strong>Check and add</strong>。",
      "tg.q2.q": "关闭网页后测试会中断吗？报告会丢失吗？",
      "tg.q2.a":
        "不会。测试在云端异步执行，结束后会发送邮件提醒。在试用有效期内，随时用同一邮箱和新的验证码登录 <code>trial.autored.ai</code> 即可查看结果并下载报告。",
      "tg.q3.q": "试用只支持 1 次运行，如果中途手动停止会怎样？",
      "tg.q3.a":
        "当云端 Worker 启动时即计为 1 次运行；如果点击 <strong>Stop</strong>，系统会立即回收虚拟机并保留已记录的所有发现。若在 Worker 启动前就因环境原因失败，系统会自动退还次数（最多 2 次）。",
      "tg.q4.q": "试用之后想接入更多资产或私有云部署怎么办？",
      "tg.q4.a":
        "你可以直接使用我们开源的 <code>worker-runtime</code> 与 <code>pai-skills</code> 自建控制平面，或邮件联系 <a href=\"mailto:flashoop@gmail.com\" class=\"mono\" style=\"text-decoration: underline\">flashoop@gmail.com</a> 探讨自带模型密钥（BYO Key）与自有云账号部署方案。",

      "tg.ctaLabel": "准备开始",
      "tg.ctaTitle": "在你的 Staging API 上跑一次免费自动化红队测试",
      "tg.ctaDesc":
        "全程自助接入，约 3 分钟完成登录与 DNS 验证，测试开始后 20 分钟内获得带可复现 Proof 的完整安全报告。",
      "tg.ctaPrimary": "前往 trial.autored.ai →",
      "tg.ctaSecondary": "联系我们",
    },
  },
};
