import { defineConfig } from 'tsdown';

export default defineConfig({
    // (only re-exports of @n3rdw1z4rd/core/smoke-ui/node-graph now, and its stylesheet as it was;
    // core stays a peer, and CodeMirror a dependency, so old apps keep the code panel)
    entry: ['src/index.ts', 'src/worker.ts'],
    format: 'esm',
    unbundle: true,
    platform: 'neutral',
    dts: true,
    clean: true,
    copy: [{ from: 'src/style.css', to: 'dist' }],
});
