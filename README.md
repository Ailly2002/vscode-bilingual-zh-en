# VS Code 中英双语语言包

在中文命令旁直接查看英文原文。跟着英文教程操作时，看到 **Expand Selection** 就能在「选择（Selection）」菜单中找到「扩大选区（Expand Selection）」。

**[下载 bilingual.vsix](https://github.com/Ailly2002/vscode-bilingual-zh-en/releases/download/v1.0.0/bilingual.vsix)** · VS Code 1.151.0 起的 1.x 版本 · 已在 Windows 上测试

![选择菜单中的双语命令和快捷键](menu.png)

## 安装与切换

1. 下载上面的 VSIX 文件。在 VS Code 扩展视图的「…」菜单中选择「从 VSIX 安装…」，选中下载的文件。
2. 按 F1，搜索 **Configure Display Language**，选择 **中文（英文原文）**（zh-x-en）。
3. 重启 VS Code。要恢复单语界面，在同一列表选择简体中文或 English。

也可以在下载目录运行 `code --install-extension bilingual.vsix`，再按上面的步骤切换语言。

![双语欢迎页](welcome.png)

## 覆盖范围

v1.0.0 包含 23,586 条双语文本，其中主界面 22,409 条，内置扩展 1,177 条。较长说明、含动态参数的提示及缺少对应翻译的内容可能只显示一种语言。小窗口中部分标签可能被截断。

## 本地构建

使用 Node.js 22 或更高版本和 zip。在仓库根目录运行下列命令，将两个路径替换为简体中文扩展目录和包含 out/nls.keys.json 的 VS Code 应用目录。

```sh
node build.cjs "/path/to/ms-ceintl.vscode-language-pack-zh-hans-1.148.2026121217" "/path/to/resources/app"
(cd pack && zip -r ../bilingual.vsix .)
```

构建脚本按模块和翻译键匹配中英文。发布包基于 [VS Code](https://github.com/microsoft/vscode) 1.151.0 和 [微软简体中文语言包](https://github.com/microsoft/vscode-loc) 1.148.2026121217。项目由社区独立制作。上游许可和第三方声明见 [LICENSE.md](LICENSE.md) 和 [ThirdPartyNotices.txt](ThirdPartyNotices.txt)。
