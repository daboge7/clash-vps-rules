# clash-vps-rules

适用于 Clash Verge Rev（Mihomo 内核）的单文件分流配置。海外 AI 和主要海外平台优先走自己的 VPS，中国大陆网站直连，其余连接由 VPS 兜底。

**[复制 config.yaml 的订阅地址](https://raw.githubusercontent.com/daboge7/clash-vps-rules/main/config.yaml)** · [查看配置源码](./config.yaml)

## 导入和自动更新

1. 在 Clash Verge Rev 的「订阅」页导入上面的地址，将订阅命名为 `VPS 分流`。在订阅设置里开启自动更新，间隔可设为 1440 分钟。
2. 配置自己的节点。公开文件中的 `vps.example.invalid` 和 `REPLACE_ME` 是占位值。如果本机已配置下文所述的全局扩展脚本，直接沿用即可。
3. 准备使用时选中该订阅，在首页选择「规则」模式。启用系统代理可接管遵循系统代理设置的应用；需要覆盖终端等应用时，可启用 TUN 虚拟网卡模式。

### 在本机注入节点

打开「订阅」页的「全局扩展脚本」。下例只处理名为 `VPS 分流` 的订阅，并核对节点名称、协议和占位地址。先把示例字段换成自己的 Shadowsocks 节点参数；已有其他脚本逻辑时，把对应逻辑合入现有的 `main` 函数。真实凭据只保存在本机。

```javascript
function main(config, profileName) {
  if (profileName !== "VPS 分流") return config;

  const node = (config.proxies || []).find(
    p => p.name === "VPS" && p.type === "ss" && p.server === "vps.example.invalid"
  );
  if (node) {
    node.server = "你的服务器地址";
    node.port = 443;                // 填写实际端口
    node.cipher = "aes-256-gcm";    // 填写实际加密方式
    node.password = "你的节点密码";
  }
  return config;
}
```

仅使用本地配置时，也可以下载 `config.yaml`，在 `proxies` 中直接填写完整节点参数，保留节点名 `VPS`，再通过「从文件导入」加载。后续仓库修改可通过远程订阅同步；本地导入的副本需要手动更新。

## 分流顺序

Mihomo 从上到下匹配，第一条命中的规则决定出口。

| 顺序 | 匹配条件 | 出口 |
| --- | --- | --- |
| 1 | 自定义直连域名（`ideapex.net` 及其子域名） | DIRECT |
| 2 | 显式 AI 域名、后缀、关键词和正则，以及海外 AI 分类。覆盖主站、API、登录、CDN 等配套服务 | VPS |
| 3 | Google、YouTube、GitHub、Telegram、Netflix 等平台分类，以及其他命中海外域名库的网站 | VPS |
| 4 | 命中中国大陆域名库，或已知目标 IP 属于中国大陆 | DIRECT |
| 5 | 其余域名和 IP | VPS |

因此，海外规则与国内名单重叠时，海外规则优先。多个应用共用的登录或 CDN 域名也会按同一规则分流。`GEOIP,CN,DIRECT,no-resolve` 只检查已经知道的目标 IP，避免为了判断归属而主动解析名单外的域名。

## 规则来源和刷新

显式 AI 规则合并了以下仓库及其引用清单中的域名，去除了重复项和已被父域后缀覆盖的条目。刷新订阅会拉取本仓库已发布的配置。GeoSite 和 GeoIP 数据由 Mihomo 按配置每 24 小时单独检查更新。

- [xiaolai · Anthropic / Claude 规则](https://github.com/xiaolai/anthropic-claude-surge-rules-set)
- [blackmatrix7 · ios_rule_script](https://github.com/blackmatrix7/ios_rule_script)
- [VPSDance · AI Proxy Rules](https://github.com/VPSDance/ai-proxy-rules)
- [MetaCubeX · GeoSite 和 GeoIP 数据](https://github.com/MetaCubeX/meta-rules-dat)

## 验证是否生效

在「日志」或「连接」页观察新请求。访问 `gemini.google.com` 应看到 `using VPS`，访问 `www.feishu.cn` 应看到 `using DIRECT`。开启 TUN 后，也可在终端运行以下命令，再按域名筛选日志：

```sh
curl --noproxy '*' -I https://gemini.google.com/
curl --noproxy '*' -I https://www.feishu.cn/
```

若日志显示正在连接 `vps.example.invalid`，检查订阅名称及本机脚本是否匹配。首页偶尔显示「暂无激活的代理节点」时，可直接查看日志中的实际出口；本配置的规则直接引用名为 `VPS` 的节点。
