<div align="center">

<img src="web/public/logo.png" width="140" alt="XZ" />

# XZ — AI 自主攻防演练平台（Autonomous AI Security Assessment Platform）

**基于 ARTEX 二次开发 · 多 Agent 协作渗透 / 边界识别 / 网络纵深 / 多出口容灾 / 报告自动化**

[![Release](https://img.shields.io/github/v/release/DF8899/xz-pentest?label=版本&color=blue)](https://github.com/DF8899/xz-pentest/releases)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)
![Go](https://img.shields.io/badge/Go-1.24+-00ADD8?logo=go&logoColor=white)
![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20macOS%20%7C%20Docker-lightgrey)

**Go 单体后端** · **Next.js 内嵌前端** · **PostgreSQL** · **多 Agent 自主推进** · **全程证据留痕**

<img src="assets/tg-group.png" alt="XZ 交流群" width="620" />

</div>

---

## 这是什么

XZ 是基于 **ARTEX** 二次开发、让大模型自主推进攻防演练的控制台：你下达目标与授权范围，规划者拆解任务、
多个执行者并行推进、双图（全局资产图 + 任务探索图）沉淀进展，发现自动归档并形成证据链，
最终一键导出评估报告。

XZ is an AI-driven security assessment platform (a fork of ARTEX): you define targets and
authorized scope, a planner decomposes the task, multiple executors run in parallel, a
dual-graph (global asset graph + task exploration graph) accumulates progress, and findings
are auto-archived into an evidence chain for one-click report export.

内置多个评估原子能力 + 领域专家团队 + 多出口代理容灾，配合任意 OpenAI 协议的大模型
（Anthropic / OpenAI / DeepSeek / 自建网关均可）即可开跑。

> ⚠️ **免责声明**：仅供已授权的安全评估与教学研究使用。请遵守当地法律法规，
> 未经授权对他人系统进行评估属违法行为。因使用本项目产生的一切法律责任与后果，
> 均由使用者自行承担。

---

## 快速开始

> 依赖 **PostgreSQL**（安装脚本 / Compose 自动处理）；自动化执行需在 UI 里配置 **LLM**。

### 一键安装（推荐）

```bash
git clone https://github.com/DF8899/xz-pentest.git
cd xz-pentest
./install.sh
```

脚本会检测 / 自动安装 Docker，可选「全部 Docker」或「本地编译运行」。装好后打开
**http://localhost:8787**（首次进入 `/setup` 设置管理员密码）。

### Docker Compose

```bash
git clone https://github.com/DF8899/xz-pentest.git
cd xz-pentest
cp .env.example .env          # 填 POSTGRES_PASSWORD、可选 API Key
docker compose up -d
# → http://localhost:8787
```

### 从源码编译单二进制

```bash
cd web && npm ci && npm run build:static && cd ..
cp -r web/out server/webui/dist
CGO_ENABLED=0 go build -tags embedui -o xz ./cmd/xz
./start.sh
```

> 请用 `start.sh` / `start.bat` 启动，它是守护脚本，页面「一键更新」靠它完成换装。

---

## 为什么是 XZ

- **不是「扫描器 + 大模型」的拼接**：规划与执行是事件驱动的多 Agent 协作，任务被拆成可追溯的意图流，每一步都有来源与依据，而不是一条大提示词从头跑到尾。
- **双图沉淀进展**：全局资产图是不断成长的「资产真值库」，任务探索图是「探索血缘」，两者互相印证，避免重复劳动。
- **把「授权边界」落到代码**：范围与出口是硬约束，不是提示词里的建议——出网全走代理，节点失效自动切换，绝不裸奔直连。
- **完成判定不可绕过**：目标是任务完成的唯一依据，达成后还有收尾评估软闸门，确认没有遗漏的扩展空间才正式收官。
- **证据链可复现**：从「发现」到「影响可验证」，全程留痕，报告是交付物而不是附件。

---

## 核心能力总览

| 能力域 | 说明 |
| --- | --- |
| 多 Agent 自主推进 | 规划者拆解 + 多执行者并行 + 调度中心巡检纠偏 |
| 边界识别 | 子域枚举、路径盘点、防护指纹识别、回环 / 内网 / 云元数据探测 |
| 网络纵深探索 | 主机存活 / 端口 / 服务识别、目录服务枚举、凭据复用矩阵 |
| 多出口代理容灾 | 多节点池 + 自动熔断切换 + 订阅分组 + 跳板转发 |
| 领域专家团队 | Web/API · 支付安全 · 身份认证 · 云 IAM · 容器/K8s · 代码审计 · 检测工程 · 风险评估 · 报告与证据 |
| 报告与证据链 | 全程留痕 + 发现自动归档 + 一键导出评估报告 |

---

## 能力深潜

### ① 多出口代理容灾（出网全走代理）

- **多出口节点池**：配置任意多个 HTTP / SOCKS5 出口，支持随机、粘滞、轮询策略。
- **自动熔断切换**：节点失效自动熔断切到下一个可用节点，任务不中断，熔断状态落盘。
- **严格出口模式**：所有出口全熔断时直接阻断，绝不直连兜底，避免本机真实出口泄漏。
- **订阅分组 + clash/mihomo 落地**：订阅出口自动分组，多套策略组，TUN 模式全局接管。
- **跳板转发**：支持经跳板机转发，隐藏真实来源。

### ② 网络纵深探索（从边界到内部）

- **主机 / 网段面**：`expand_cidr`（CIDR / IP 范围展开）→ `tcp_probe`（并发存活 + 端口 + banner）→ `nbns_probe`（UDP 137 单包拿主机名，无需凭据）。
- **Web 暴露面**：`dir_probe`（路径盘点，404 过滤 / 401·403 标注）、`subdomain_probe`（字典子域枚举 + 泛解析去噪）、`waf_probe`（防护指纹识别 + 探测变形引擎）、`ssrf_probe`（回环 / 内网 / 云元数据差分探测）。
- **目录服务侦察**：`ldap_enum`（LDAP 枚举）、`asrep_roast`（AS-REP 检查）、`smb_check`（SMB 协商 / 匿名 / 凭据验证 / 共享枚举）。
- **凭据复用矩阵**（拿到一个凭据 → 全入口系统性验证复用）：`ssh_check`（SSH）、`http_login_check`（Web 登录）、`smb_check`（SMB）、`db_check`（数据库）。

### ③ 调度中心（Supervisor）智能化

- **全局调度**：跨任务巡检、纠偏跑偏任务、自主发现新目标。
- **自主决策**：缺参默认先执行、主动汇报，不事事问操作员，真正做到自动化。
- **收尾评估软闸门**：目标达成后不草草收尾，先评估是否还有范围内扩展空间（内网扩展 / 权限提升 / 凭据复用），有则继续、无才正式收官。
- **思考强度动态调整**：调度中心按任务复杂度与进展，实时分级调整各任务的推理强度——复杂卡点自动加深思考，简单机械自动省算力，不固定一个档位跑到底。

### ④ 领域专家团队

按领域拆分的专家 Agent，独立提示词 + 独立工具集，接到领域前缀意图时自动加载对应技能条令：
Web/API · 支付安全 · 身份认证 · 云 IAM · 容器/K8s · 代码审计 · 检测工程 · 风险评估 · 报告与证据。

### ⑤ 报告与证据链自动化

- **证据留痕**：全程记录每步动作与响应，形成完整证据链。
- **发现自动归档**：发现自动写入，附带可复现证据与影响分析。
- **一键导出报告**：聚合成可交付的评估报告。

### ⑥ 前端完善

补齐技能管理、工具管理、出口池管理等页面，侧边栏 / 确认弹窗 / 根布局等多项修复。

---

## 系统架构

### 组件关系

```
操作员 → Web 控制台（Next.js，内嵌于二进制）
              │
              ▼
       调度中心 Supervisor（全局巡检 / 纠偏 / 收尾评估）
              │
     ┌────────┼────────┐
     ▼        ▼        ▼
  规划者    执行者×N   领域专家
  Planner   Workers   Experts
     │        │        │
     └────────┼────────┘
              ▼
   双图（全局资产图 + 任务探索图）+ 证据链
              │
              ▼
        PostgreSQL（真值库 + 留痕）
```

### 技术栈

- **后端**：Go 单体，事件驱动多 Agent 运行时
- **前端**：Next.js，静态导出后内嵌进二进制（单文件交付）
- **存储**：PostgreSQL（资产、任务、探索血缘、证据、发现）
- **模型接入**：任意 OpenAI 协议（Anthropic / OpenAI / DeepSeek / 自建网关），多通道轮询

### 一次任务的完整生命周期

```
下达目标 + 授权范围 → 规划者拆解意图 → 执行者并行推进
  → 资产 / 证据沉淀进双图 → 调度中心巡检纠偏
  → 目标全部达成 → 收尾评估软闸门 → 一键导出报告
```

---

## 与 ARTEX 上游的主要差异

| 维度 | 上游 | XZ |
| --- | --- | --- |
| 出网 | 直连为主 | 多出口代理池 + 自动熔断切换 + 严格出口模式 |
| 纵深 | 基础侦察 | 主机 / 网段 / 目录服务 / 凭据复用矩阵一条龙 |
| 调度 | 基础派工 | 全局巡检 + 自主决策 + 收尾评估软闸门 + 思考强度动态调整 |
| 专家 | 通用执行 | 按领域拆分专家团队 |
| 报告 | 基础导出 | 全程证据链 + 发现自动归档 + 一键交付 |

---

## 交流群

<div align="center">

<img src="assets/tg-group.png" alt="XZ 交流群" width="740" />

</div>

---

## 许可与免责声明

本项目采用 **GNU Affero General Public License v3.0（AGPL-3.0）** 授权，完整条款见 [LICENSE](LICENSE)。

**本项目仅供已授权的安全评估与教学研究使用。** 请遵守当地法律法规，未经授权对他人系统进行评估属违法行为。**因使用本项目产生的一切法律责任与后果，均由使用者自行承担。**
