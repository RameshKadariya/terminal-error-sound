import * as path from 'path';
import * as fs from 'fs';
import * as vscode from 'vscode';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export function playErrorSound(extensionPath: string): void {
  const config = vscode.workspace.getConfiguration('terminalErrorSound');
  
  if (!config.get('enabled')) {
    return;
  }

  const soundsDir = path.join(extensionPath, 'sounds');
  
  // Get available sound files
  let soundFiles: string[] = [];
  try {
    if (fs.existsSync(soundsDir)) {
      soundFiles = fs.readdirSync(soundsDir)
        .filter(file => /\.(wav|mp3|ogg)$/i.test(file))
        .map(file => path.join(soundsDir, file));
    }
  } catch (e) {
    console.error('Error reading sounds directory:', e);
    return;
  }

  if (soundFiles.length === 0) {
    console.warn('No sound files found in sounds directory');
    return;
  }

  // Pick a random sound
  const randomSound = soundFiles[Math.floor(Math.random() * soundFiles.length)];
  
  // Play sound using platform-specific commands
  playSoundFile(randomSound).catch(err => {
    console.error('Failed to play sound:', err.message);
  });
}

async function playSoundFile(soundFile: string): Promise<void> {
  const platform = process.platform;
  
  try {
    if (platform === 'win32') {
      // Windows - Use different methods for WAV vs MP3
      const fileExt = soundFile.toLowerCase().split('.').pop();
      
      if (fileExt === 'wav') {
        // For WAV files: Use SoundPlayer (works perfectly, no visible window)
        await execAsync(`powershell -WindowStyle Hidden -Command "$PlayWav=New-Object System.Media.SoundPlayer; $PlayWav.SoundLocation='${soundFile}'; $PlayWav.playsync()"`);
      } else {
        // For MP3/other files: Use MediaPlayer (no visible window)
        await execAsync(`powershell -WindowStyle Hidden -Command "Add-Type -AssemblyName presentationCore; $mediaPlayer = New-Object System.Windows.Media.MediaPlayer; $mediaPlayer.open('${soundFile}'); Start-Sleep -Seconds 1; $mediaPlayer.Play(); Start-Sleep -Seconds 3; $mediaPlayer.Stop(); $mediaPlayer.Close()"`);
      }
    } else if (platform === 'darwin') {
      // macOS - use afplay (plays in background)
      await execAsync(`afplay "${soundFile}"`);
    } else {
      // Linux - try multiple players (all play in background)
      try {
        await execAsync(`aplay "${soundFile}"`);
      } catch {
        try {
          await execAsync(`mpg123 -q "${soundFile}"`);
        } catch {
          try {
            await execAsync(`ffplay -nodisp -autoexit -loglevel quiet "${soundFile}"`);
          } catch {
            try {
              await execAsync(`paplay "${soundFile}"`);
            } catch (err) {
              console.error('No audio player found on Linux. Install aplay, mpg123, ffmpeg, or pulseaudio-utils.');
            }
          }
        }
      }
    }
  } catch (err: any) {
    console.error(`Error playing sound on ${platform}:`, err.message);
  }
}
