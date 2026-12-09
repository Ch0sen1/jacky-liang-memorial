# Security

The site is static: there is no server, no database and no login, so the attack surface is
the build and the links on the page.

**Please report privately** using GitHub's [private vulnerability reporting][report] on this
repository, rather than a public issue. That covers:

- a dependency with a known vulnerability that reaches the built page;
- a way to inject markup through content fields (`entries.ts`, `strings.ts`, `gatherings.ts`);
- an XSS or clickjacking hole in the built HTML, or a missing header a static host could set;
- a leaked credential in the history.

Out of scope: the free counter API (`abacus.jasoncameron.dev`) being inflatable or unreliable,
spam in issues, and anything requiring control of GitHub or the domain registrar.

There are no secrets in this repository, by design. The deploy step commits built files to the
`gh-pages` branch of this same repository; if you believe a token has leaked, say so in the report and rotate
it rather than quoting it.

[report]: https://github.com/Ch0sen1/jacky-liang-memorial/security/advisories/new
