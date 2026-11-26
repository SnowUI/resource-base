<!-- AI-CONTRACT: tier=L1 | id=snowui-resource-base | scope=snowui/resource-base -->
# SnowUI Resource Base 仓库规则（L1）

读者：在 `snowui/resource-base` 工作的维护者与 AI。本仓库维护公开包 `@snowui-design-system/resource-base`，负责 SnowUI 原始图标／素材资产（`raw-assets/`）、构建产物（`assets/`）、集合解析元数据与资源许可清单。

## 红线与章节索引

- `[RB-READ-01]` 必读顺序：[Project/AGENTS.md](../../AGENTS.md) → [snowui/AGENTS.md](../AGENTS.md) → 本文件 → 命中专题 → §1
- `[RB-RIGHTS-01]` 未取得 Owner 新一轮书面确认前，严禁增删改 `raw-assets/` 或篡改 `approvedSourceSetSha256` → §2
- `[RB-PUBLIC-01]` 本仓库公开分发至 GitHub 与 npm：[README.md](README.md)、许可声明与报告严禁包含本机绝对路径或内部运维敏感信息 → §2
- `[RB-GATE-TEST]` 未收到 Owner 验收指令严禁运行 `tests/` 测试套件或 `--check` 门禁 → §2

## 1. 启动阅读链与一跳路由

开始任何任务前，先完成 `[Project/AGENTS.md](../../AGENTS.md) → [snowui/AGENTS.md](../AGENTS.md) → 本文件` 并运行 `node ../../brain/bin/brain.mjs intake --project resource-base --q "<需求词>"`（收尾运行 `brain.mjs done --project snowui ...` 与 `brain.mjs impact snowui`；独立检出缺上层时先说明缺口），再按意图一跳直达：

| 任务意图 | 本仓与共享权威落点 |
| --- | --- |
| 图标解析、集合映射与运行时导出 | [src/index.ts](src/index.ts) · [src/icon-resolver.ts](src/icon-resolver.ts) · [src/collections.ts](src/collections.ts) · [src/icon-mappings.ts](src/icon-mappings.ts) |
| 原始资产处理与 Iconify 同步流水线 | [scripts/process-all.ts](scripts/process-all.ts) · [scripts/sync-iconify.ts](scripts/sync-iconify.ts) · [scripts/check-switch.ts](scripts/check-switch.ts) |
| 资源版权策略、Owner 确认与清单生成 | [resource-license-policy.json](resource-license-policy.json) · [OWNER_RESOURCE_LICENSE_CONFIRMATION.md](OWNER_RESOURCE_LICENSE_CONFIRMATION.md) · [scripts/resource-license-manifest.mjs](scripts/resource-license-manifest.mjs) → [RESOURCE_LICENSE_MANIFEST.json](RESOURCE_LICENSE_MANIFEST.json) |
| 包许可与第三方署名 | [PACKAGE_LICENSE.md](PACKAGE_LICENSE.md) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) |
| 组件内置图标边界与发布门禁 | [ComponentGuidelines §2.7](../docs/standards/ComponentGuidelines.md#27-组件内置-icon-规范) · [ReleaseSpec.md](../docs/standards/ReleaseSpec.md) |

## 2. 仓库职责与维护边界

1. **原始资产与哈希锁定**：`raw-assets/` 的文件集合与内容受 [OWNER_RESOURCE_LICENSE_CONFIRMATION.md](OWNER_RESOURCE_LICENSE_CONFIRMATION.md) 与 [resource-license-policy.json](resource-license-policy.json) 的 SHA-256 锁定；任何素材变动须先由 Owner 确认权利，再同步更新本仓与 `resource-svelte`、`resource-react` 的确认记录及 `RESOURCE_LICENSE_MANIFEST.json`。
2. **公开包卫生与语言分工**：[README.md](README.md)、[PACKAGE_LICENSE.md](PACKAGE_LICENSE.md)、[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 与代码注释统一使用英文，`reports/` 输出统一使用相对路径，严禁写入本机目录前缀或文内变更日志。
3. **下游联动与验收节奏**：资源元数据或资产产物变更后须评估下游 `../resource-svelte` 与 `../resource-react` 的重新生成；`tests/` 与 `--publication` 校验仅在 Owner 发出验收指令后执行。
