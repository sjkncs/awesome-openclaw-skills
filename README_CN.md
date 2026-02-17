<div align="center">

<!-- 语言切换 -->
<a href="./README.md">English</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#-关于">中文文档</a>

<br/>
<br/>

<h1>🦞 Awesome OpenClaw Skills</h1>

<p>
<strong>精选 1715+ 社区构建的 OpenClaw AI 技能，按类别组织。</strong><br/>
<sub>包含桌面技能管理器，支持一键安装和本地 Gateway 连接。</sub>
</p>

<br/>

<!-- 徽章第一行 -->
<a href="https://awesome.re"><img src="https://awesome.re/badge-flat2.svg" alt="Awesome"/></a>
<img src="https://img.shields.io/badge/技能数-1715+-38bdf8?style=flat-square" alt="Skills"/>
<a href="https://github.com/sjkncs/awesome-openclaw-skills/releases"><img src="https://img.shields.io/github/v/release/sjkncs/awesome-openclaw-skills?style=flat-square&color=4ade80&label=版本" alt="Release"/></a>
<img src="https://img.shields.io/github/last-commit/sjkncs/awesome-openclaw-skills?style=flat-square&label=更新" alt="Updated"/>
<a href="./LICENSE"><img src="https://img.shields.io/github/license/sjkncs/awesome-openclaw-skills?style=flat-square&color=a78bfa" alt="License"/></a>

<!-- 徽章第二行 -->
<br/>
<a href="https://github.com/sjkncs/awesome-openclaw-skills/stargazers"><img src="https://img.shields.io/github/stars/sjkncs/awesome-openclaw-skills?style=social" alt="Stars"/></a>&nbsp;
<a href="https://github.com/sjkncs/awesome-openclaw-skills/network/members"><img src="https://img.shields.io/github/forks/sjkncs/awesome-openclaw-skills?style=social" alt="Forks"/></a>

<br/>
<br/>

<!-- 下载按钮 -->
<a href="https://github.com/sjkncs/awesome-openclaw-skills/releases/latest"><img src="https://img.shields.io/badge/⬇_Windows-0078D4?style=for-the-badge&logo=windows&logoColor=white" alt="Windows"/></a>&nbsp;
<a href="https://github.com/sjkncs/awesome-openclaw-skills/releases/latest"><img src="https://img.shields.io/badge/⬇_macOS-000000?style=for-the-badge&logo=apple&logoColor=white" alt="macOS"/></a>&nbsp;
<a href="https://github.com/sjkncs/awesome-openclaw-skills/releases/latest"><img src="https://img.shields.io/badge/⬇_Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Linux"/></a>

</div>

---

## 📌 关于

[OpenClaw](https://www.clawhub.com/) 是一个在本地运行的 AI 助手，直接在你的设备上运行。**技能（Skills）** 扩展了它的能力 — 与外部服务交互、自动化工作流、执行专业任务。本合集帮助你发现和安装合适的技能。

> 技能遵循 **Anthropic 制定的 Agent Skill 规范** — 一个面向 AI 编程助手的开放标准。

### ✨ 亮点

<table>
<tr><td>🎯</td><td><b>18 个精选 AI/ML 技能</b> — 涵盖机器学习、计算机视觉、NLP、大数据、AI Agent 工作流</td></tr>
<tr><td>🖥️</td><td><b>桌面技能管理器</b> — Electron 应用，一键安装、Gateway 连接、分类浏览</td></tr>
<tr><td>🔄</td><td><b>OpenClaw 2026.2.14</b> — 最新运行时，修复飞书插件、已验证 Gateway</td></tr>
</table>

---

## 🚀 安装方式

### ClawHub CLI 命令行

```bash
npx clawhub@latest install <skill-slug>
```

### 手动安装

| 位置 | 路径 | 优先级 |
|------|------|--------|
| **工作区** | `<项目>/skills/` | 最高 |
| **全局** | `~/.openclaw/skills/` | 中等 |
| **内置** | _（自带）_ | 最低 |

### 替代方式

> 将技能的 GitHub 仓库链接直接粘贴到 OpenClaw 对话中 — 助手会自动完成安装。

---

## 🖥️ 桌面技能管理器

<table>
<tr>
<td width="50%">

**功能特性**

- 按类别浏览 1715+ 技能
- 通过 ClawHub CLI 一键安装
- 实时连接本地 Gateway（`ws://127.0.0.1:18789`）
- 已安装技能状态跟踪
- 全分类搜索和筛选
- 跨平台支持：Windows、macOS、Linux

</td>
<td width="50%">

**快速启动**

```bash
cd openclaw-skills-desktop
npm install
npm start
```

**构建可执行文件**

```bash
npm run build:win    # Windows .exe
npm run build:mac    # macOS .dmg
npm run build:linux  # Linux AppImage
```

</td>
</tr>
</table>

---

## 📂 项目结构

```
awesome-openclaw-skills/
├── README.md                      # 英文文档
├── README_CN.md                   # 中文文档（本文件）
├── CONTRIBUTING.md                # 贡献指南
├── LICENSE                        # MIT 许可证
└── openclaw-skills-desktop/       # 桌面应用程序
    ├── package.json               # 依赖和构建配置
    ├── main.js                    # Electron 主进程
    ├── preload.js                 # 上下文桥接（IPC）
    ├── index.html                 # 暗色主题 UI
    └── .gitignore
```

---

## 🎯 精选技能 — sjkncs 版

为 AI/ML、数据科学和计算机视觉工作流精选的 **18 个生产级技能**：

<table>
<tr><th align="left">领域</th><th align="left">技能</th><th align="left">说明</th></tr>
<tr>
<td>🤖 <b>机器学习 / MLOps</b></td>
<td><code>senior-ml-engineer</code> · <code>peft</code> · <code>wandb-monitor</code> · <code>decision-trees</code> · <code>nodetool</code></td>
<td>ML 流水线、LoRA 微调、W&amp;B 监控、决策分析、可视化工作流</td>
</tr>
<tr>
<td>👁️ <b>计算机视觉</b></td>
<td><code>vision-sandbox</code> · <code>deepread-ocr</code></td>
<td>Gemini 视觉沙盒、AI 原生 OCR</td>
</tr>
<tr>
<td>🧠 <b>NLP / 向量嵌入</b></td>
<td><code>engram</code> · <code>local-rag-search</code> · <code>chromadb-memory</code> · <code>memory-baidu-embedding-db</code> · <code>lightrag</code> · <code>causal-inference</code></td>
<td>语义搜索、RAG、ChromaDB、百度向量、LightRAG、因果推理</td>
</tr>
<tr>
<td>📊 <b>数据分析</b></td>
<td><code>supabase</code></td>
<td>数据库操作，支持向量搜索</td>
</tr>
<tr>
<td>🤝 <b>AI Agent / LLM</b></td>
<td><code>gemini</code> · <code>gemini-deep-research</code> · <code>perplexity</code> · <code>agent-orchestration</code></td>
<td>Gemini CLI、深度研究、AI 搜索、多智能体编排</td>
</tr>
</table>

> 所有技能自动安装至 `~/.openclaw/workspace/skills/`，Gateway 启动时自动加载。

---

## 📝 更新日志

<details open>
<summary><b>v1.0.0 — 2026-02-16</b></summary>
<br/>

- ✅ 精选并安装了 **18 个 AI/ML 技能**，覆盖 5 个领域
- ✅ 构建了 **桌面技能管理器**（Electron），支持一键安装和 Gateway 连接
- ✅ 升级 OpenClaw `2026.2.9` → `2026.2.14`
- ✅ 修复飞书插件配置 — 移除无效 `feishu-openclaw`，启用内置 `feishu` 插件
- ✅ 验证 Gateway 运行于 `ws://127.0.0.1:18789`，飞书 WebSocket 长连接正常
- ✅ 发布至 GitHub，包含 Release v1.0.0

</details>

---

## 🙏 致谢

<table>
<tr>
<td align="center" width="50%">
<a href="https://github.com/VoltAgent"><img src="https://img.shields.io/badge/VoltAgent-原始列表-38bdf8?style=for-the-badge&logo=github" alt="VoltAgent"/></a>
<br/><br/>
创建并维护原始<br/><a href="https://github.com/VoltAgent/awesome-openclaw-skills">awesome-openclaw-skills</a> 精选列表
</td>
<td align="center" width="50%">
<a href="https://www.clawhub.com/"><img src="https://img.shields.io/badge/OpenClaw-技能平台-4ade80?style=for-the-badge" alt="OpenClaw"/></a>
<br/><br/>
构建 OpenClaw 平台和 ClawHub<br/>技能注册表，托管 3,000+ 技能
</td>
</tr>
<tr>
<td align="center">
<a href="https://www.anthropic.com/"><img src="https://img.shields.io/badge/Anthropic-Agent_Skill_标准-a78bfa?style=for-the-badge" alt="Anthropic"/></a>
<br/><br/>
制定 Agent Skill 规范，<br/>AI 助手的开放标准
</td>
<td align="center">
<img src="https://img.shields.io/badge/社区-1715+_技能-fb923c?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="Community"/>
<br/><br/>
数百位开发者构建并<br/>维护的技能生态系统
</td>
</tr>
</table>

---

## 🤝 贡献

欢迎贡献！请参阅 [CONTRIBUTING.md](CONTRIBUTING.md) 了解详情。

- 🆕 通过 Pull Request 提交新技能
- 🔧 改进现有技能定义
- 🐛 报告失效或更名的技能
- 📦 建议特定领域的精选技能包

> **注意：** 请关注社区认可的、由开发团队发布并经过实际验证的技能。质量优先。

---

## 📄 许可证

> **MIT 许可证** — 详见 [LICENSE](LICENSE)
>
> 列表中的技能由各自作者创建和维护。我们不审计、不背书、不保证安全性或正确性。使用前请自行审查。
>
> 发现问题？请 [提交 Issue](https://github.com/sjkncs/awesome-openclaw-skills/issues)，我们会及时处理。

---

<div align="center">
<sub>由 <a href="https://github.com/sjkncs">@sjkncs</a> 用 ❤️ 构建 · 基于 <a href="https://github.com/VoltAgent/awesome-openclaw-skills">VoltAgent</a> 分叉</sub><br/>
<sub>© 2026 · <a href="#">返回顶部 ↑</a></sub>
</div>
