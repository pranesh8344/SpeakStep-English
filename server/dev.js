import { spawn } from 'node:child_process';

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

// Use --watch so edits to server/*.js reload automatically during development
const server = spawn('node', ['--watch', 'server/index.js'], { stdio: 'inherit', shell: isWin });
const vite = spawn(npmCmd, ['run', 'dev'], { stdio: 'inherit', shell: isWin });

function shutdown() {
  server.kill();
  vite.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
server.on('exit', (code) => {
  if (code !== null && code !== 0) process.exit(code);
});
