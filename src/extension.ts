import * as vscode from 'vscode';
import { playErrorSound } from './soundPlayer';

let lastErrorTime = 0;
const ERROR_DEBOUNCE_MS = 500;

export function activate(context: vscode.ExtensionContext) {
	console.log('Terminal Error Audio Alerts extension activated');

	// Register test sound command
	const testSoundCommand = vscode.commands.registerCommand('terminal-error-audio-alerts.testSound', () => {
		playErrorSound(context.extensionPath);
		vscode.window.showInformationMessage('Playing error sound...');
	});

	context.subscriptions.push(testSoundCommand);

	// Setup terminal shell integration monitoring
	setupTerminalShellIntegrationMonitoring(context.extensionPath, context);
}

function setupTerminalShellIntegrationMonitoring(extensionPath: string, context: vscode.ExtensionContext): void {
	// Listen for terminal shell execution end events
	const shellExecutionEndListener = vscode.window.onDidEndTerminalShellExecution((event) => {
		// Check if command failed (non-zero exit code)
		if (event.exitCode !== 0 && event.exitCode !== undefined) {
			const now = Date.now();
			
			// Debounce to prevent sound spam
			if (now - lastErrorTime > ERROR_DEBOUNCE_MS) {
				lastErrorTime = now;
				
				// Play random error sound
				playErrorSound(extensionPath);
				
				// Log for debugging
				console.log(`Terminal command failed with exit code: ${event.exitCode}`);
				console.log(`Command: ${event.execution.commandLine.value}`);
			}
		}
	});

	// Listen for shell integration changes (when shell integration becomes available)
	const shellIntegrationChangeListener = vscode.window.onDidChangeTerminalShellIntegration((event) => {
		console.log(`Shell integration ${event.shellIntegration ? 'activated' : 'deactivated'} for terminal: ${event.terminal.name}`);
	});

	context.subscriptions.push(shellExecutionEndListener, shellIntegrationChangeListener);
}

export function deactivate() {}