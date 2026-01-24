If Vercel blocks pnpm lifecycle scripts with a message like:

```
Ignored build scripts: unrs-resolver@1.11.1.
Run "pnpm approve-builds" to pick which dependencies should be allowed
to run scripts.
```

Options:

1) Use the included `vercel-build` script (recommended)

- In your Vercel Project settings, set the **Build Command** to:

```
pnpm run vercel-build
```

This script runs `pnpm approve-builds` (non-fatal) and then the normal build. It allows the build to continue in CI even when interactive approval would otherwise stop the process.

2) Switch Vercel to use `npm` instead of `pnpm` (reliable alternative)

- Set Install Command to: `npm ci`
- Set Build Command to: `npm run build`

3) Force-continue the build (not recommended)

- Set Build Command to:

```
pnpm install && pnpm approve-builds || true && pnpm run build
```

This will continue the build even if approval isn't granted, but it may hide lifecycle-script risks.

Notes:
- After changing the Build Command, trigger a redeploy in Vercel.
- If you prefer, run `pnpm approve-builds` locally, approve the packages, commit any generated approval files, and push; then redeploy.
