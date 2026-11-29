import { defineConfig } from 'tsdown';

export default defineConfig({
    // one output file per source module, so dist/ keeps the layout package.json's "exports" point
    // at; unlike plain tsc, relative imports get their .js extensions, so Node can load dist/ too.
    // Dependencies and peers (core, smoke-ui, CodeMirror) stay imports, as before.
    entry: ['src/**/*.ts', 'src/**/*.tsx'],
    format: 'esm',
    unbundle: true,
    platform: 'neutral',
    dts: true,
    clean: true,
    copy: [{ from: 'src/style.css', to: 'dist' }],
});
