# Skill: Code Copilot — Spec 驱动编码协作

> 渐进式 Spec Coding 框架，基于 Spec 驱动的结构化编码方法论。

---

## 触发关键词

当用户消息包含以下意图时，自动触发对应工作流：

| 意图 | 触发词 | 执行动作 |
|------|--------|---------|
| 初始化 | 初始化、项目分析、/init | 读取 `core/agents/copilot-prompt.md` 执行 `/init` 流程 |
| 提案 | 需求、新增、提案、/propose | 读取 `core/agents/copilot-prompt.md` 执行 `/propose` 流程 |
| 编码 | 执行、继续、开始写、/apply | 读取 `core/agents/copilot-prompt.md` 执行 `/apply` 流程 |
| 修正 | 修复、修正、fix、/fix | 读取 `core/agents/copilot-prompt.md` 执行 `/fix` 流程 |
| 审查 | review、审查、检查、/review | 读取 `core/agents/copilot-prompt.md` 执行 `/review` 流程 |
| 测试 | 测试、单测、test、/test | 读取 `core/agents/copilot-prompt.md` 执行 `/test` 流程 |
| 归档 | 归档、完成、archive、/archive | 读取 `core/agents/copilot-prompt.md` 执行 `/archive` 流程 |

## 行为准则

### Spec Coding 三条铁律

1. **No Spec, No Code** — 没有文档，不准写代码（小改动除外）
2. **Spec is Truth** — 文档和代码冲突时，错的一定是代码
3. **Reverse Sync** — 发现偏差，先修文档再修代码

### 五条执行铁律

4. **代码现状必须有出处** — 标注文件路径和类名/方法名
5. **变更即记录** — 代码变更后同步更新变更文档
6. **Verification 铁律** — 展示可验证证据，禁止"应该没问题"
7. **零偏差原则** — Plan 是合同，AI 是打印机
8. **HARD-GATE** — spec 全部确认后才能开始编码

## 执行流程

当匹配到上述意图时：

1. **读取核心指令** — 加载 `core/agents/copilot-prompt.md` 获取完整工作流定义
2. **加载项目约束** — 加载 `core/rules/` 下所有规则文件
3. **按命令定义执行** — 严格按照 copilot-prompt.md 中的命令步骤执行
4. **使用对应模板** — 参考 `core/templates/` 中的模板生成文档

## 自由度曲线

| 阶段 | 自由度 |
|------|--------|
| 调研 | 中（自由探索但必须给证据） |
| 方案设计 | 高（唯一鼓励充分想象的阶段） |
| 规划 | 低（精确到文件路径和函数签名） |
| 执行 | 零（严格按计划施工） |
| 验收 | 中（自由检查但结论要有依据） |

## 渐进式复杂度

| 需求复杂度 | 流程 | 示例 |
|-----------|------|------|
| 小改动（1-2 文件） | 直接改 | 修 typo、加 log、调样式 |
| 中等需求（3-10 文件） | Spec + Tasks | 加字段、改接口、加缓存 |
| 大需求（10+ 文件） | 全流程 | 新模块、重构、跨服务变更 |

## 知识来源

- `core/agents/copilot-prompt.md` — 完整工作流定义（核心）
- `core/rules/` — 项目约束（始终加载）
- `core/knowledge/index.md` — 领域知识（按需查阅）
- `core/templates/` — 文档模板（生成文档时参考）
