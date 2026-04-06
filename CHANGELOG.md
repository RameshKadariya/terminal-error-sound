# Change Log

All notable changes to the "Terminal Error Audio Alerts" extension will be documented in this file.

## [0.1.0] - 2026-03-26

### Added
- Initial release of Terminal Error Audio Alerts extension
- Automatic error detection in terminal output using Shell Integration API
- Support for multiple sound files (WAV format)
- Cross-platform support (Windows, Mac, Linux)
- Configurable volume control (0-1 scale)
- Enable/disable toggle for error sounds
- Test Sound command for manual testing
- Shell integration for monitoring terminal output
- Comprehensive error pattern detection
- Auto-activation on VS Code startup

### Features
- Detects common error patterns: "command not found", "Error", "failed", etc.
- Randomly selects from available sound files
- Debounced sound playback to prevent spam
- Configuration through VS Code settings
- Works with all terminal types (bash, PowerShell, cmd, etc.)
