# Security Policy

## Reporting a vulnerability

Please **do not** open a public issue for security problems. Instead, use GitHub's
[private vulnerability reporting](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)
on this repository, or email the maintainer. You'll get an acknowledgement within
a few days.

## How Cadence protects data

- **Row Level Security (RLS):** every table enables RLS with owner-only policies.
  The browser only ever holds the public anon key, which by itself can read or
  write nothing that doesn't belong to the signed-in user.
- **Server-only secrets:** the service-role key is never exposed to the client
  (it must not carry a `NEXT_PUBLIC_` prefix) and is only used in trusted server
  code.
- **Validated configuration:** `src/env.ts` validates all environment variables
  at startup with Zod, so a misconfigured deploy fails fast and loudly.
- **Session handling:** auth tokens are refreshed in `proxy.ts`, and responses
  carrying auth cookies are marked non-cacheable to stop a CDN from serving one
  user's session to another.
- **Security headers:** HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options`,
  `Referrer-Policy`, and `Permissions-Policy` are set on every response.
- **Automated scanning:** CodeQL analyzes every push/PR, and Dependabot keeps
  dependencies patched.

## Known gaps / planned hardening

Tracked in [ROADMAP.md](./ROADMAP.md):

- Strict Content-Security-Policy with per-request nonces.
- Rate limiting on authentication endpoints.

## Supported versions

This project is pre-1.0 and ships from `main`. Security fixes land on `main`.
