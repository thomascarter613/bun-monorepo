# Security

Report vulnerabilities privately to the repository owner.

Required security checks:

```bash
bun run security:secrets
bun run security:vuln
bun run security:policy
```

CI also runs secret scanning, dependency/security scans, and repository posture checks.
