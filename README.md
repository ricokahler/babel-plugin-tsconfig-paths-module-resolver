# babel-plugin-tsconfig-paths-module-resolver

[![npm](https://img.shields.io/npm/v/babel-plugin-tsconfig-paths-module-resolver)](https://www.npmjs.com/package/babel-plugin-tsconfig-paths-module-resolver)
[![Tests](https://github.com/ricokahler/babel-plugin-tsconfig-paths-module-resolver/actions/workflows/test.yml/badge.svg)](https://github.com/ricokahler/babel-plugin-tsconfig-paths-module-resolver/actions/workflows/test.yml)

Resolve TypeScript's [`paths` aliases][2] when Babel compiles your imports. This plugin configures [`babel-plugin-module-resolver`][0] with [`tsconfig-paths`][1].

## Quickstart

```sh
npm install --save-dev babel-plugin-tsconfig-paths-module-resolver
```

Add the plugin to your Babel config, such as `.babelrc.json`:

```json
{
  "plugins": ["babel-plugin-tsconfig-paths-module-resolver"]
}
```

Set `baseUrl` and `paths` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

When your build uses this Babel configuration, Babel rewrites imports such as `@/utils` to point at `src/utils`.

## Advanced usage

`babel-plugin-tsconfig-paths-module-resolver` accepts the same options as [`babel-plugin-module-resolver`](https://github.com/tleunen/babel-plugin-module-resolver/blob/master/DOCS.md).

You can supply those extra options in your babel configuration file like so:

```js
{
  "presets": [
    // ...
    "@babel/preset-typescript",
    // ...
  ],
  "plugins": [
    // ...
    [
      "tsconfig-paths-module-resolver",
      // add extra options here
      // 👇👇👇
      {
        // see here:
        // https://github.com/tleunen/babel-plugin-module-resolver/blob/master/DOCS.md
      }
      // 👆👆👆
    ]
  ]
};
```

### `resolvePath` and `createResolvePath`

[`babel-plugin-module-resolver`][0] includes [a configuration option](https://github.com/tleunen/babel-plugin-module-resolver/blob/master/DOCS.md#resolvepath) to allow you to programmatically resolve your imports.

This plugin provides a `resolvePath` implementation powered by [`tsconfig-paths`][1]. If you'd like to implement your own `resolvePath` implementation while still utilizing this plugin's default implementation, you can separately import `createResolvePath` that returns a `resolvePath` implementation.

```js
const createResolvePath = require('babel-plugin-tsconfig-paths-module-resolver/create-resolve');
const defaultResolvePath = createResolvePath();

/**
 * @param sourceFile {string} the input source path
 * @param currentFile {string} the absolute path of the current file
 * @param opts {any} the options as passed to the Babel config
 * @return {string}
 */
function customResolvePath(sourceFile, currentFile, opts) {
  // ...
  const result = defaultResolvePath(sourceFile, currentFile, opts);
  // ...

  return result;
}

// .babelrc.js
module.exports = {
  presets: [
    // ...
    '@babel/preset-typescript',
    // ...
  ],
  plugins: [
    // ...
    [
      'tsconfig-paths-module-resolver',
      {
        // 👇👇👇
        resolvePath: customResolvePath,
        // 👆👆👆
      },
    ],
  ],
};
```

[0]: https://github.com/tleunen/babel-plugin-module-resolver
[1]: https://github.com/dividab/tsconfig-paths
[2]: https://www.typescriptlang.org/docs/handbook/modules/reference.html#paths
