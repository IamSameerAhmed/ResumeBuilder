import { spawn } from 'child_process';
const child = spawn('npx', ['tsx', 'server.ts'], { env: { ...process.env, NODE_ENV: 'production' } });
child.stdout.on('data', data => console.log('stdout:', data.toString()));
child.stderr.on('data', data => console.error('stderr:', data.toString()));
child.on('close', code => console.log('child process exited with code', code));
setTimeout(() => child.kill(), 5000);
