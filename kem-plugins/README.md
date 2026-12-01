# KEM 插件包

本目录存放 **KEM 宿主插件**（Cordis 插件）的可发布构建产物，与仓库根目录下的
REM2 kernel 插件（`plugin.json` + `dist/index.js`）是两套不同的插件契约：

| 维度 | REM2 kernel 插件 | KEM 宿主插件 |
| --- | --- | --- |
| 清单 | `plugin.json`（id / entry / contributes / compatibility） | `package.json` 的 `kem` 字段（id / apiVersion / client / host / configuration） |
| 产物 | `dist/index.js` | `dist/`（客户端 bundle）+ `host.mjs`（宿主模块） |
| 发现方式 | 仓库根目录下的 `plugin.json`（`scripts/registry-lib.mjs` 的 `discoverPlugins`） | KEM 宿主从市场包或 `KEM_DEV_PLUGIN` 目录加载 |

因为 `discoverPlugins` 只扫描仓库根目录的一级子目录，本目录下的 KEM 插件包不会
进入 `registry/index.json`，两套插件互不影响。

## 目录

| 插件 | 说明 | 来源仓库 |
| --- | --- | --- |
| `local-player/` | 本地播放器：曲库扫描、播放队列、目录导入、曲目右键菜单与系统媒体能力 | `D:\projects\kem-local-player` |
| `local-lyrics/` | 本地歌词：LRC / SYLT / USLT 解析、歌词同步、双行显示与桌面歌词浮窗 | `D:\projects\kem-local-player-lyrics` |

## 使用

```bash
# 开发模式直连（KEM 启动时读取环境变量，多个目录以 ; 分隔）
KEM_DEV_PLUGIN="D:\projects\kem-local-player;D:\projects\kem-local-player-lyrics" kem
```

生产环境由 KEM 市场安装包目录提供同一份产物；本目录保存的是构建后的快照，
来源仓库更新后需要重新构建并同步。

## 更新流程

1. 在来源仓库完成修改并通过 `pnpm check` 与 `pnpm test`。
2. `pnpm build` 生成新的 `dist/`（客户端）与 `host-dist/`、`host.mjs`（宿主）。
3. 覆盖本目录中对应插件的 `package.json`、`host.mjs`、`dist/`、`host-dist/`。
4. 提交该插件的变更。
