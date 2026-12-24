<img src=".github/logo.svg" width="72" height="72" alt="">

# template-ts

Starting point for umpty TypeScript projects.

## Install and update

```sh
npm install --global --allow-remote=root https://github.com/umpty/template-ts/releases/latest/download/template-ts.tgz
```

Run the same command again to update. As a library, with the version you want:

```sh
npm install https://github.com/umpty/template-ts/releases/download/v<version>/template-ts-<version>.tgz
```

The newest version is on the [release page](https://github.com/umpty/template-ts/releases/latest). From npm 12 on, the project that uses it needs `allow-remote=root` in its `.npmrc`.

## Usage

```ts
import { greet } from 'template-ts';

greet('world');
```

## Development

```sh
make check
```

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
