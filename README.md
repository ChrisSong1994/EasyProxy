# EasyProxy

科学上网插件

# 安装

## Chrome / Edge

1. 在 [Release](https://github.com/songjun/chrome-proxy-extension/releases) 页面下载最新版本的压缩包
   ![下载最新版本的压缩包](./snapshot/%E6%88%AA%E5%9B%BE0.png)
2. 打开浏览器扩展页面：
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
3. 开启 `开发者模式`
4. 点击 `加载已解压的扩展程序`，选择下载的代码目录
   ![加载已解压的扩展程序](./snapshot/%E6%88%AA%E5%9B%BE1.png)

## Firefox

由于 Firefox 和 Chrome 的 `manifest.json` 格式略有不同（主要是后台脚本定义），需要使用专门的配置文件。

1. 下载代码。
2. 将项目根目录下的 `manifest.firefox.json` 重命名为 `manifest.json`（建议先备份原有的 `manifest.json`）。
3. 打开 Firefox，进入 `about:debugging#/runtime/this-firefox`。
4. 点击 `临时载入附加组件...`。
5. 选择目录中的 `manifest.json` 文件。

![加载 Firefox 扩展](./snapshot/%E6%88%AA%E5%9B%BE2.png)