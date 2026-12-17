// Chinese (zh) translation dictionary for autored.ai.
// English copy lives in the HTML files and is cached automatically on first switch.
window.SITE_I18N = {
  zh: {
    pages: {
      index: {
        title: "autored.ai — 面向现代云环境的自动化红队平台",
        description:
          "autored.ai — 面向现代云环境的自动化红队平台。由 worker-runtime 与 pai-skills 驱动的开源、云端隔离安全自动化基础设施。",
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
    },

    strings: {
      // Shared navigation & actions
      "nav.projects": "项目",
      "nav.contribute": "参与贡献",
      "nav.joinUs": "加入我们",
      "nav.applyNow": "立即申请",
      "nav.home": "首页",
      "ui.copied": "已复制",
      "ui.copy": "复制",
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
      "home.tracks": "开放方向：云端基础设施 · 沙箱智能体 · 信息收集技能 · 协议工具链",

      "home.projectsLabel": "活跃仓库",
      "home.projectsTitle": "autored.ai 的核心开源基础组件",
      "home.projectsDesc":
        "每个仓库都以清晰的边界解决自动化红队中的一个层级，采用 Apache-2.0 协议，并提供零成本离线测试套件，让任何人都能立即参与贡献。",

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
      "contrib.form.tip":
        "站点维护者提示：在 <code>assets/config.js</code> 中配置 <code>tallyFormId</code> 即可在此处直接嵌入实时 Tally 表单。",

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
      "ps.prevBtn": "上一个：worker-runtime",
    },
  },
};
