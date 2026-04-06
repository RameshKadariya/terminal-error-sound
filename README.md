# 🔊 FAHHH! Terminal Error Sounds 💥

> **Never miss a failed build again!** Get instant audio feedback when your terminal commands fail with hilarious "FAHHH" and "GOPH GOPH" sound effects! 🎵

[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/RameshJi.terminal-error-audio-alerts?style=for-the-badge&logo=visual-studio-code&logoColor=white&color=0098FF)](https://marketplace.visualstudio.com/items?itemName=RameshJi.terminal-error-audio-alerts)
[![Downloads](https://img.shields.io/visual-studio-marketplace/d/RameshJi.terminal-error-audio-alerts?style=for-the-badge&color=success)](https://marketplace.visualstudio.com/items?itemName=RameshJi.terminal-error-audio-alerts)
[![Rating](https://img.shields.io/visual-studio-marketplace/r/RameshJi.terminal-error-audio-alerts?style=for-the-badge&color=yellow)](https://marketplace.visualstudio.com/items?itemName=RameshJi.terminal-error-audio-alerts)
[![License](https://img.shields.io/github/license/RameshKadariya/terminal-error-sound?style=for-the-badge)](LICENSE)

---

## 🎬 What is This?

Ever run a command, switch tabs, and come back 10 minutes later to find it failed? **NOT ANYMORE!**

This VS Code extension plays **HILARIOUS sound effects** whenever your terminal commands fail:
- 🔊 **"FAHHH!"** - The classic disappointment sound
- 🎵 **"GOPH GOPH!"** - The funny error alert

No more silent failures. No more wasted time. Just pure, audible feedback! 🎉

---

## ✨ Features

🎲 **Random Sound Selection** - Keeps it fresh with different sounds  
🔊 **Automatic Detection** - Uses VS Code Shell Integration API  
🎚️ **Volume Control** - Adjust to your preference (0-1)  
⚙️ **Easy Toggle** - Enable/disable anytime  
🖥️ **Cross-Platform** - Works on Windows, Mac, and Linux  
⚡ **Zero Config** - Works out of the box!  
🧪 **Test Command** - Try it before you fail! (Ctrl+Shift+P → "Test Error Sound")

---

## 🚀 Installation

### From VS Code Marketplace
1. Open VS Code
2. Press `Ctrl+Shift+X` (or `Cmd+Shift+X` on Mac)
3. Search for **"Terminal Error Audio Alerts"**
4. Click **Install**
5. Enjoy the sounds! 🎵

### From Command Line
```bash
code --install-extension RameshJi.terminal-error-audio-alerts
```

---

## 🎮 How to Use

### Automatic Mode (Default)
Just run commands in your terminal! When something fails, you'll hear it:

```bash
npm run build  # ❌ FAHHH! (if it fails)
git push       # ❌ GOPH GOPH! (if it fails)
python app.py  # ❌ Sound plays on error!
```

### Manual Test
Want to hear the sounds without breaking anything?

1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type: **"Test Error Sound"**
3. Press Enter
4. 🎵 Listen to the magic!

---

## ⚙️ Configuration

Open VS Code Settings (`Ctrl+,`) and search for **"Terminal Error"**:

| Setting | Description | Default |
|---------|-------------|---------|
| `terminalErrorSound.enabled` | Enable/disable error sounds | `true` |
| `terminalErrorSound.volume` | Volume level (0.0 - 1.0) | `0.5` |

### Example Settings
```json
{
  "terminalErrorSound.enabled": true,
  "terminalErrorSound.volume": 0.8
}
```

---

## 🎵 Sound Files

This extension includes two hilarious sound effects:
- **Sound1F.wav** - The classic "FAHHH!" disappointment sound
- **Sound2G.wav** - The funny "GOPH GOPH!" error alert

Sounds are randomly selected to keep things interesting! 🎲

---

## 🛠️ How It Works

This extension uses VS Code's **Shell Integration API** to detect when terminal commands fail:

1. 👂 Listens to terminal command execution
2. 🔍 Checks exit codes (non-zero = error)
3. 🎵 Plays a random sound effect
4. 🎉 You stay informed!

**Supported Error Patterns:**
- Command not found
- Permission denied
- Syntax errors
- Build failures
- Git errors
- npm/yarn errors
- Python exceptions
- And many more!

---

## 🎯 Why You Need This

### Before This Extension:
```
❌ Command fails silently
❌ You switch tabs
❌ Come back 10 minutes later
❌ Realize it failed
❌ Waste time debugging
```

### After This Extension:
```
✅ Command fails
✅ "FAHHH!" plays immediately
✅ You know instantly
✅ Fix it right away
✅ Save time and sanity!
```

---

## 🎬 Demo

### Terminal Error Detection
```bash
$ npm run build
# Build fails...
# 🔊 "FAHHH!" plays
# You immediately know something went wrong!
```

### Works with Everything
- ✅ npm/yarn commands
- ✅ Git operations
- ✅ Python scripts
- ✅ Shell scripts
- ✅ Build tools
- ✅ Any terminal command!

---

## 🤝 Contributing

Found a bug? Want to add more sounds? Contributions are welcome!

1. Fork this repo
2. Create a feature branch: `git checkout -b my-new-feature`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin my-new-feature`
5. Submit a pull request 🎉

---

## 📝 Development

### Setup
```bash
git clone https://github.com/RameshKadariya/terminal-error-sound.git
cd terminal-error-sound
npm install
```

### Build
```bash
npm run compile
```

### Test
```bash
# Press F5 in VS Code to open Extension Development Host
# Or run:
npm test
```

### Package
```bash
npm install -g @vscode/vsce
vsce package
```

---

## 🐛 Troubleshooting

### No Sound Playing?

1. **Check Shell Integration**: Make sure you see a small dot (●) next to your terminal commands
2. **Enable in Settings**: Verify `terminalErrorSound.enabled` is `true`
3. **Test Manually**: Run "Test Error Sound" command
4. **Check Volume**: Ensure `terminalErrorSound.volume` is > 0
5. **Restart VS Code**: Sometimes a restart helps!

### Sound Too Loud/Quiet?

Adjust the volume in settings:
```json
{
  "terminalErrorSound.volume": 0.3  // Quieter
}
```

---

## 📜 License

MIT License - feel free to use this in your projects!

---

## 🌟 Show Your Support

If this extension made you laugh or saved you time:

⭐ **Star this repo** on GitHub  
💬 **Rate it** on [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=RameshJi.terminal-error-audio-alerts)  
🐦 **Share it** with your developer friends  
☕ **Buy me a coffee** (coming soon!)

---

## 🎉 Fun Facts

- 🎵 Sounds play randomly to keep things interesting
- 🚀 Uses official VS Code Shell Integration API
- 🔒 No telemetry, no tracking, no BS
- 💯 100% open source
- 🎨 Works with all VS Code themes
- 🌍 Supports all languages and shells

---

## 📞 Contact

**Author:** Ramesh Kadariya  
**Publisher:** RameshJi  
**GitHub:** [@RameshKadariya](https://github.com/RameshKadariya)

---

<div align="center">

### 🎵 Made with ❤️ and lots of "FAHHH!" moments 🎵

**[Install Now](https://marketplace.visualstudio.com/items?itemName=RameshJi.terminal-error-audio-alerts)** | **[Report Bug](https://github.com/RameshKadariya/terminal-error-sound/issues)** | **[Request Feature](https://github.com/RameshKadariya/terminal-error-sound/issues)**

</div>
