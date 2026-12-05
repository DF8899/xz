<div align="center">

<img src="web/public/logo.png" width="140" alt="XZ" />

# XZ

**AI 自主渗透测试平台 · 打点绕防 / 内网纵深 / 代理容灾 / 报告自动化增强版**

本项目是 [ARTEX](https://github.com/Autumn-27/ARTEX) 的 **XZ 二开版**（Fork 二次开发）：
在上游多 agent 自主渗透框架之上，新增打点绕防、内网纵深一条龙、多出口代理容灾、
调度中心智能化与报告自动化等能力，并完成品牌重塑。Go 后端 + Next.js 前端，
编译为**单文件二进制**（前端内嵌），一条命令完成部署。

</div>

---

## 这是什么

XZ 是一个让 LLM 自主执行渗透测试的控制台：你下达目标与授权范围，planner 拆解意图、
多个 worker 并行执行、双图（全局资产图 + 任务探索图）沉淀进展，漏洞自动上报并形成证据链，
最终一键导出渗透测试报告。

内置多个渗透原子能力 + 领域专家团队 + 多出口代理容灾，配合任意 OpenAI 协议的大模型
（Anthropic / OpenAI / DeepSeek / 自建网关均可）即可开跑。

> ⚠️ **免责声明**：仅供已授权的安全测试与教学研究使用。请遵守当地法律法规，
> 未经授权对他人系统测试属违法行为。延续上游 AGPL-3.0 许可证与使用限制。

---

## 快速开始

> 依赖 **PostgreSQL**（安装脚本 / Compose 自动处理）；自动化执行需在 UI 里配置 **LLM**。

### 一键安装（推荐）

```bash
git clone https://github.com/Michael8857-maker/xz.git
cd xz
./install.sh
```

脚本会检测 / 自动安装 Docker，可选「全部 Docker」或「本地编译运行」。装好后打开
**http://localhost:8787**（首次进入 `/setup` 设置管理员密码）。

### Docker Compose

```bash
git clone https://github.com/Michael8857-maker/xz.git
cd xz
cp .env.example .env          # 填 POSTGRES_PASSWORD、可选 ANTHROPIC_API_KEY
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

## XZ 二开增强了什么

相对上游 ARTEX，XZ 在实战链路与自动化能力上做了系统性增强：

### ① 多出口代理容灾（出网永不裸奔）

- **多出口节点池**：配置任意多个 HTTP / SOCKS5 出口，支持随机、粘滞、轮询策略。
- **自动熔断切换**：节点失效自动熔断切到下一个可用节点，任务不中断，熔断状态落盘。
- **严格出口模式**：所有出口全熔断时直接阻断，绝不直连兜底，避免本机真实 IP 泄漏。
- **订阅分组 + clash/mihomo 落地**：订阅出口自动分组，多套策略组，TUN 模式全局接管。
- **跳板转发**：支持经跳板机转发，隐藏真实来源。

### ② 内网纵深一条龙（从立足点到域内）

- **主机 / 网段面**：`expand_cidr`（CIDR / IP 范围展开）→ `tcp_probe`（并发存活 + 端口 + banner）→ `nbns_probe`（UDP 137 单包拿主机名，无需凭据）。
- **Web 攻击面**：`dir_probe`（敏感路径摸底，404 过滤 / 401·403 标注）、`subdomain_probe`（字典子域枚举 + 泛解析去噪）、`waf_probe`（WAF 指纹识别 + payload 变形引擎）、`ssrf_probe`（回环 / 内网 / 云元数据差分探测）。
- **域内侦察**：`ldap_enum`（LDAP 枚举）、`asrep_roast`（AS-REP 检查）、`smb_check`（SMB 协商 / 匿名 / 凭据验证 / 共享枚举）。
- **凭据复用矩阵**（拿到一个凭据 → 全入口系统性验证复用）：`ssh_check`（SSH）、`http_login_check`（Web 登录）、`smb_check`（SMB）、`db_check`（数据库）。

### ③ 调度中心（Supervisor）智能化

- **全局调度**：跨任务巡检、纠偏跑偏任务、自主发现新目标。
- **自主决策**：缺参默认先执行、主动汇报，不事事问操作员，真正做到自动化。
- **收尾评估软闸门**：目标达成后不草草收尾，先评估是否还有范围内扩展空间（内网扩展 / 权限提升 / 凭据复用），有则继续、无才正式收官。

### ④ 领域专家团队

按领域拆分的专家 Agent，独立提示词 + 独立工具集，接到领域前缀意图时自动加载对应技能条令：
Web/API · 支付安全 · 身份认证 · 云 IAM · 容器/K8s · 代码审计 · 检测工程 · 风险评估 · 报告与证据。

### ⑤ 报告与证据链自动化

- **证据留痕**：全程记录每步动作与响应，形成完整证据链。
- **漏洞自动上报**：发现漏洞自动写入，附带可复现证据与影响分析。
- **一键导出报告**：聚合成可交付的渗透测试报告。

### ⑥ 前端完善

补齐技能管理、工具管理、出口池管理等页面，侧边栏 / 确认弹窗 / 根布局等多项修复。

---

## 交流群

<div align="center">

<img src="assets/tg-group.png" alt="XZ 交流群" width="740" />

</div>

---

## 许可与免责声明

本项目采用 **GNU Affero General Public License v3.0（AGPL-3.0）** 授权，完整条款见 [LICENSE](LICENSE)。

**本项目仅供已授权的安全测试与教学研究使用。** 请遵守当地法律法规，未经授权对他人系统测试属违法行为。**因使用本项目产生的一切法律责任与后果，均由使用者自行承担。**
