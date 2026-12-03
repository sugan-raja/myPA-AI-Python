# Taskmate AI documentation site

The docs site uses Docusaurus and Node.js 20 or later. It does not import the Python app or use the root lockfile.

## Local build

1. From the repository root, initialize Git LFS.

   ```text
   git lfs install --local
   ```

2. Download the demo from Git LFS.

   ```text
   git lfs pull
   ```

3. Change to `website/`.
4. Install the packages from the lockfile.

   ```text
   npm ci
   ```

5. Build the site.

   ```text
   npm run build
   ```

6. Check that the build contains the binary demo.

   ```text
   node scripts/verify-demo.mjs
   ```

7. Serve the build.

   ```text
   npm run serve
   ```

8. Open [the local project site](http://localhost:3000/myPA-AI-Python/).

## Documentation map

- [About Taskmate AI](docs/about/index.mdx): product scope, links to setup, and [architecture](docs/about/architecture.md).
- [Getting started](docs/getting-started/installation.md): installation and setup checks.
- [How to use](docs/using-mypa/conversation-basics.md): voice input and follow-up prompts.
- [Technical guides](docs/technical-guides/api-reference.md): Python functions, tests, and known issues.
- [Demo](docs/demo.mdx): video player and YouTube link.
- [Privacy](docs/privacy.mdx): local data and network requests.
- [Credits](docs/credits.mdx): ownership, upstream dependencies, and demo credit.

## GitHub Pages

Before you publish, confirm the demo credit and redistribution rights with the project owner. In the repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**. The [workflow](../.github/workflows/deploy.yml) runs after pushes to `master` and `feat/documentation`. It also accepts a manual run. If Pages environment rules restrict branches, allow the intended deployment branch.

The workflow downloads LFS objects and publishes `website/build/`. GitHub Pages does not serve the source repository's LFS pointer as a video. The project site path is `/myPA-AI-Python/`.

## Documentation search

The [local search theme](https://github.com/easyops-cn/docusaurus-search-local) indexes the docs during `npm run build`. GitHub Pages serves the index with the site. No account, API key, or external crawler is necessary.

To check search locally, build the site and run `npm run serve`. Open the site and search for `Ollama fallback` in the navigation bar.
