const fs = require("fs");
const path = require("path");

const configPath = path.join(__dirname, "clash_config.yml");
const backgroundPath = path.join(__dirname, "background.js");

function convertAndInjectRules() {
  try {
    // 1. 读取并解析 Clash 配置
    const fileContent = fs.readFileSync(configPath, "utf-8");
    const lines = fileContent.split("\n");

    let inRules = false;
    const jsLines = [];

    for (const line of lines) {
      const stripped = line.trim();
      if (stripped.startsWith("rules:")) {
        inRules = true;
        continue;
      }

      if (inRules && stripped.startsWith("- ")) {
        const content = stripped.substring(2).trim();
        const parts = content.split(",");

        if (parts.length < 3) {
          continue;
        }

        const type = parts[0].trim();
        const value = parts[1].trim();
        const target = parts[2].trim();

        if (target === "DIRECT" && value !== "local") {
          continue; // 跳过 DIRECT 规则（local 除外），以允许回退到 Proxy
        }

        let pacResult = '"DIRECT"';
        if (target === "Proxy") {
          pacResult = '"PROXY ${host}:${port}"';
        } else if (target === "REJECT") {
          pacResult = '"PROXY 127.0.0.1:65535"';
        } else if (target === "DIRECT") {
          pacResult = '"DIRECT"';
        } else {
          pacResult = '"PROXY ${host}:${port}"';
        }

        let statement = "";
        if (type === "DOMAIN-SUFFIX") {
          statement = `  if (shExpMatch(host, "${value}") || shExpMatch(host, "*.${value}")) return ${pacResult};`;
        } else if (type === "DOMAIN-KEYWORD") {
          statement = `  if (shExpMatch(host, "*${value}*")) return ${pacResult};`;
        } else if (type === "DOMAIN") {
          statement = `  if (host === "${value}") return ${pacResult};`;
        }

        if (statement) {
          jsLines.push(statement);
        }
      }
    }

    // 添加默认回退到生成的规则
    const rulesContent = jsLines.join("\n");
    
    // 2. 读取 background.js
    let backgroundContent = fs.readFileSync(backgroundPath, "utf-8");
    `host" || sExpMatch(h, *.local")") return "DIRECT;
  if (/^127\\.0\\.0\\.1$/.test(host) || /^10\\./.test(host) || /^192\\.168\\./.test(host) || /^172\\.(1[6-9]|2[0-9]|3[0-1])\\./.test(host)`;
    // 3. Prepare new function body
    const startMarker = "function FindProxyForURL(url, host) {";
    const endMarker = 'return "PROXY ${host}:${port}";\n}';
    const firstLine =
      '  if (isPlainHostName(host) || host === "localhost" || host === "127.0.0.1") return "DIRECT";';

    const newFunctionBody = `
    ${startMarker}
    ${firstLine}
    ${rulesContent}
    ${endMarker}
    `;

    // 4. 注入到 background.js
    // 匹配 `const getPacScript = (host, port) => ` ... `;`
    const regex = /(const getPacScript = \(host, port\) => `)[\s\S]*?(`;)/;

    if (regex.test(backgroundContent)) {
      const newContent = backgroundContent.replace(
        regex,
        `$1\n${newFunctionBody}\n$2`
      );
      fs.writeFileSync(backgroundPath, newContent, "utf-8");
      console.log(
        "Successfully updated background.js with new rules from clash_config.yml"
      );
    } else {
      console.error("Could not find getPacScript in background.js");
      process.exit(1);
    }
  } catch (err) {
    console.error("Error converting/updating rules:", err);
    process.exit(1);
  }
}

convertAndInjectRules();
