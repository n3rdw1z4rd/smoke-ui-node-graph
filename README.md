# @n3rdw1z4rd/smoke-ui-node-graph (moved)

The node graph editor is now part of [`@n3rdw1z4rd/core`](https://github.com/n3rdw1z4rd/core): see
`src/smoke-ui/node-graph/README.md` there. This package's last version only re-exports it, so code
that still imports `@n3rdw1z4rd/smoke-ui-node-graph` keeps working while you switch:

| Was | Now |
|---|---|
| `@n3rdw1z4rd/smoke-ui-node-graph` | `@n3rdw1z4rd/core/smoke-ui/node-graph` |
| `@n3rdw1z4rd/smoke-ui-node-graph/worker` | `@n3rdw1z4rd/core/smoke-ui/node-graph/worker` |
| `@n3rdw1z4rd/smoke-ui-node-graph/style.css` | `@n3rdw1z4rd/core/css/node-graph.css` |

CodeMirror (`codemirror`, `@codemirror/lang-javascript`, `@codemirror/theme-one-dark`,
`@codemirror/view`) is an optional peer dependency of core, where this package installed it for you:
add it to your app when you switch, or the code panel (✎) shows how to install it instead.
