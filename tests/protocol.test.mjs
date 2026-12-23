import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
describe('generated MCP capabilities over stdio', () => {
  let client;
  beforeAll(async () => {
    client = new Client({ name: 'generated-protocol-test', version: '1.0.0' },
      { versionNegotiation: { mode: 'auto' } });
    await client.connect(new StdioClientTransport({ command: process.execPath, args: ['dist/stdio.js'], env: { ...process.env }, stderr: 'pipe' }));
  }, 15000);
  afterAll(async () => {
    if (client) await client.close();
    console.log('verified generated MCP capabilities over stdio');
  });
  it('connects to the generated stdio server', () => {
    expect(client).toBeDefined();
  });
  if (true) it('lists the generated tools', async () => {
    expect((await client.listTools()).tools.length, 'tools/list must return the generated catalog').toBe(22);
  });
  if (true) it('lists the generated resources', async () => {
    expect((await client.listResources()).resources.length).toBe(391);
  });
  if (true) it('lists the generated prompts', async () => {
    expect((await client.listPrompts()).prompts.length).toBe(7);
  });
});
