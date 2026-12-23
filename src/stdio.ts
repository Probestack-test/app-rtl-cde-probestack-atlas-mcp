import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { checkSettings } from './kit.js';
import { createServer } from './server.js';
// A required setting that is missing, or a value that is not allowed, stops the server here.
checkSettings();
const handle = serveStdio(() => createServer());
process.on('SIGTERM', () => { void handle.close(); });
