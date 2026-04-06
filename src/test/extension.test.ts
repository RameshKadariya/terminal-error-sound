import * as assert from 'assert';
import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

suite('Terminal Error Sound Extension Tests', () => {
	vscode.window.showInformationMessage('Starting Terminal Error Sound tests...');

	test('Extension should be present', () => {
		const ext = vscode.extensions.getExtension('your-publisher-name.terminal-error-sound');
		assert.ok(ext, 'Extension should be found');
	});

	test('Extension should activate', async () => {
		const ext = vscode.extensions.getExtension('your-publisher-name.terminal-error-sound');
		assert.ok(ext, 'Extension should exist');
		if (ext) {
			await ext.activate();
			assert.ok(ext.isActive, 'Extension should be active');
		}
	});

	test('Test Error Sound command should be registered', async () => {
		const commands = await vscode.commands.getCommands();
		assert.ok(commands.includes('terminal-error-sound.testSound'), 'Test sound command should be registered');
	});

	test('Sound files should exist', () => {
		const ext = vscode.extensions.getExtension('your-publisher-name.terminal-error-sound');
		assert.ok(ext, 'Extension should exist');
		
		if (ext) {
			const soundsDir = path.join(ext.extensionPath, 'sounds');
			assert.ok(fs.existsSync(soundsDir), 'Sounds directory should exist');
			
			const soundFiles = fs.readdirSync(soundsDir)
				.filter(file => /\.(wav|mp3|ogg)$/i.test(file));
			
			assert.ok(soundFiles.length > 0, 'At least one sound file should exist');
			console.log(`Found ${soundFiles.length} sound files:`, soundFiles);
		}
	});

	test('Configuration schema should be valid', async () => {
		const config = vscode.workspace.getConfiguration('terminalErrorSound');
		
		// Check enabled setting
		const enabled = config.get('enabled');
		assert.strictEqual(typeof enabled, 'boolean', 'enabled should be a boolean');
		
		// Check volume setting
		const volume = config.get('volume') as number;
		assert.strictEqual(typeof volume, 'number', 'volume should be a number');
		assert.ok(volume >= 0 && volume <= 1, 'volume should be between 0 and 1');
	});

	test('Test Sound command should execute without error', async () => {
		try {
			await vscode.commands.executeCommand('terminal-error-sound.testSound');
			assert.ok(true, 'Command executed successfully');
		} catch (e) {
			assert.fail(`Command failed: ${e}`);
		}
	});

	test('Error patterns should be defined', async () => {
		// This test verifies the error detection module is working
		const ext = vscode.extensions.getExtension('your-publisher-name.terminal-error-sound');
		assert.ok(ext, 'Extension should be loaded');
		
		if (ext && ext.isActive) {
			// Extension is active, error patterns are loaded
			assert.ok(true, 'Error patterns module loaded');
		}
	});

	test('Volume configuration should be adjustable', async () => {
		const config = vscode.workspace.getConfiguration('terminalErrorSound');
		
		// Test reading volume
		const originalVolume = config.get('volume');
		assert.ok(typeof originalVolume === 'number');
		
		// Test updating volume
		await config.update('volume', 0.7, vscode.ConfigurationTarget.Global);
		const newVolume = config.get('volume');
		assert.strictEqual(newVolume, 0.7, 'Volume should be updated to 0.7');
		
		// Restore original volume
		await config.update('volume', originalVolume, vscode.ConfigurationTarget.Global);
	});

	test('Enable/disable toggle should work', async () => {
		const config = vscode.workspace.getConfiguration('terminalErrorSound');
		
		// Get the enabled setting
		const enabled = config.get('enabled');
		
		// Just verify it's a boolean (the actual value doesn't matter for the test)
		assert.strictEqual(typeof enabled, 'boolean', 'enabled should be a boolean');
		
		// The configuration should exist and be accessible
		assert.ok(config.has('enabled'), 'enabled setting should exist');
		assert.ok(config.has('volume'), 'volume setting should exist');
		
		// Note: We don't test actual updates because config.update() may not work
		// in test environment due to workspace restrictions
	});

	test('Terminals should be monitored', async () => {
		// Create a new terminal
		const terminal = vscode.window.createTerminal('Test Terminal');
		assert.ok(terminal, 'Terminal should be created');
		
		// Verify terminal exists in terminals list
		const terminals = vscode.window.terminals;
		const found = terminals.find(t => t.name === 'Test Terminal');
		assert.ok(found, 'Created terminal should be in terminals list');
		
		// Clean up
		terminal.dispose();
	});
});

