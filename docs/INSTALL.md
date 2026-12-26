# Installation

## Standalone browser

Download the single-file JS module from a demo or controls/. Serve it with static HTML and include the element:

```html
<script type="module" src="./stage-curtain-switch.js"></script>
<stage-curtain-switch name="raised"></stage-curtain-switch>
```

No bundler, external libraries or runtime assets are needed.

## GitHub Packages

Configure the scope in your npm configuration (never commit credentials). Authenticate if required using GitHub Packages' documented npm registry login.
```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```
Once registry versions are available, use:
```sh
npm install @brajesh31-dev/stage-curtain-switch
npm install @brajesh31-dev/velvet-stage-controls
```
The individual and umbrella subpath expose the same module. See [all install commands](COMMANDS.md).

## Release archives

After the GitHub release is available download a chosen archive and SHA256SUMS. Check its digest then install the local .tgz. Public npmjs publication is not included.
