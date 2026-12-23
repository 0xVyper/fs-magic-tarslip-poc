# fs-magic ≤ 2.1.3: tar slip in `untar()` / `untgz()` (CWE-22)

A crafted archive writes files outside the destination directory, including over existing files. Upstream: [npkgz/fs-magic#8](https://github.com/npkgz/fs-magic/issues/8). No CVE: VulnCheck closed the report for the package's small user base.

```sh
./poc/run.sh    # node, npm, python3. Installs fs-magic@2.1.3 with --ignore-scripts; writes only under poc/lab
```

| File | What it does |
|---|---|
| `poc/make_archives.py` | builds the lab archives |
| `poc/extract.js` | extracts one and lists everything that changed |
| `poc/fixed-untar.js` | the containment check, with its own test |

Also observed: an entry whose parent directory does not exist raises an unhandled rejection and ends the process. Absolute names do not escape, and symlink entries are ignored.

Run only on machines you own. Author: **Thales Matheus Vasconcelos** ([@0xVyper](https://github.com/0xVyper) · [duality.zip](https://duality.zip)).
