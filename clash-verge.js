function main(config) {
  // 改成现有订阅里的 VPS 节点名或专用策略组名。
  const vps = "VPS";
  const rulesBaseUrl = "https://raw.githubusercontent.com/yangbooooo/clash-vps-rules/main";

  const targets = [...(config.proxies || []), ...(config["proxy-groups"] || [])];
  if (!targets.some((target) => target.name === vps)) {
    throw new Error("找不到 VPS 节点或策略组，请修改脚本中的 vps。");
  }

  const providerOptions = {
    type: "http",
    behavior: "classical",
    format: "yaml",
    interval: 86400,
    proxy: vps,
  };

  config["rule-providers"] = {
    ...config["rule-providers"],
    "cn-vps-overseas": {
      ...providerOptions,
      url: rulesBaseUrl + "/overseas.yaml",
      path: "./ruleset/cn-vps-overseas.yaml",
    },
    "cn-vps-direct": {
      ...providerOptions,
      url: rulesBaseUrl + "/direct.yaml",
      path: "./ruleset/cn-vps-direct.yaml",
    },
  };

  config.rules = [
    "RULE-SET,cn-vps-overseas," + vps,
    "RULE-SET,cn-vps-direct,DIRECT",
    "MATCH," + vps,
  ];
  return config;
}
