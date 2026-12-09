# Clash Verge Rev 国内直连规则

Mihomo 从上到下使用第一条匹配的规则。

1. 海外域名优先走 VPS，名单使用 GeoSite 的 `geolocation-!cn`。同一域名同时出现在两个名单时，海外规则优先。
2. 中国大陆域名或已知的中国大陆目标 IP 直连。IP 规则使用 `no-resolve`，因此只检查连接已知的目标 IP。
3. 其余连接一律走 VPS。

## 完整配置订阅

在 Clash Verge Rev 的订阅页导入 [config.yaml](https://raw.githubusercontent.com/daboge7/clash-vps-rules/main/config.yaml)，开启订阅自动更新，间隔设为 1440 分钟。选择该配置并启用规则模式。配置使用 [MetaCubeX 的 GeoSite 和 GeoIP 分类](https://github.com/MetaCubeX/meta-rules-dat)，地理数据库每 24 小时刷新。

每台设备需要在 Clash Verge 的配置目录放置 `vps-nodes.yaml`，内容为现有 VPS 的 `proxies:` 列表。节点凭据仅存放在本机。国外 AI、Google、YouTube、GitHub、Telegram、X、Netflix 和海外域名分类优先于国内直连。

## 已有订阅的扩展脚本用法

1. 打开 `clash-verge.js`，将 `vps` 改成现有配置中的 VPS 节点名或仅包含该 VPS 的策略组名。
2. 在 Clash Verge Rev 的「订阅」页右键当前 VPS 配置，打开「扩展脚本」，粘贴修改后的脚本并保存，然后选择「规则」模式。脚本会替换该订阅原有的分流规则。
3. 在「规则」页确认 `cn-vps-overseas` 和 `cn-vps-direct` 下载成功，并通过「连接」页检查实际策略。Mihomo 每 24 小时通过 VPS 拉取 GitHub 上的 `overseas.yaml` 和 `direct.yaml`。修改文件内的规则后会随规则集刷新生效，扩展脚本在客户端保存。

可在 `overseas.yaml` 中补充优先走 VPS 的域名，也可在 `direct.yaml` 的 `payload` 下添加 `DOMAIN-SUFFIX,example.cn` 一类的直连条目。国家归属和域名分类来自 Mihomo 的 GeoIP / GeoSite 数据，更新 GitHub 文件与更新地理数据是两个操作。

- [Clash Verge Rev 扩展脚本](https://www.clashverge.dev/guide/extend.html)
- [Mihomo Rule Providers](https://wiki.metacubex.one/en/config/rule-providers/)
