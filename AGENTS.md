# AGENTS.md

## Cursor Cloud specific instructions

This repository is a **content-only** repo containing a single Markdown file (`Pinaxa-Labs-Website-Content-v2.md`) — a website copy specification for the Pinaxa Labs pre-launch marketing site. There is no application code, no package manager, no build system, and no test suite.

### What's in the repo

- `Pinaxa-Labs-Website-Content-v2.md` — 630-line structured website copy covering 4 pages (Home, Platform, Why Pinaxa, About) with SEO metadata, design direction, and microcopy.

### Development environment

- **No dependencies to install.** No `package.json`, `requirements.txt`, or similar exists.
- **No lint/test/build commands.** The repo has no code to lint, test, or build.
- Python 3.12+ is available in the VM and can be used to parse/render the Markdown for validation (e.g., `python3 -c "import markdown; ..."` after `pip3 install markdown`).

### Rendering the content for review

To preview the Markdown as HTML:

```bash
pip3 install markdown
python3 -c "
import markdown
with open('Pinaxa-Labs-Website-Content-v2.md') as f:
    html = markdown.markdown(f.read(), extensions=['tables', 'toc'])
with open('/tmp/preview.html', 'w') as out:
    out.write(html)
"
python3 -m http.server 8080 -d /tmp
# Then visit http://localhost:8080/preview.html
```

### Notes

- The primary branch is `main`.
- There are no git hooks, CI pipelines, or pre-commit checks configured.
