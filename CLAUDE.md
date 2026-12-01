# CoSpace instructions

Read and follow `AGENTS.md`.

## Design system version lock

- As of 2026-12-01, keep `@vxture/design-system` at **15.6.1**.
- Upgrade only on an explicit owner instruction, including patch, minor, and
  major releases. Routine development, maintenance, dependency refreshes, and
  alignment with another product are not upgrade authorization.
- `apps/workbench/package.json` and its `pnpm-lock.yaml` use the fixed archive
  `file:vendor/vxture-design-system-15.6.1.tgz`. Preserve the archive and its
  recorded integrity; do not replace it with a range, `latest`, or a floating ref.
- `packages/ontology-ui/package.json` requires the exact peer version `15.6.1`.
  Keep the peer metadata in `apps/workbench/pnpm-lock.yaml` consistent.
- `.github/dependabot.yml` explicitly ignores DS updates. Any future updater
  configuration must also exclude DS unless an explicit upgrade is authorized.
- Registration ledger:
  https://vxturestudio.feishu.cn/wiki/Pd7Bwhp38iTFPbkxw5icB4Eqnpf
- Source locking is not evidence of a deployed version. Record runtime versions
  only when verified from actual release or runtime evidence.
