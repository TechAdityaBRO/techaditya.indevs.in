# Contributing

Thanks for taking the time to improve this project!

## Before you start

1. Check existing issues and pull requests to avoid duplicate work.
2. For a large change, open an issue first to discuss the approach.
3. Keep changes focused. Avoid unrelated formatting or redesigns.
4. Never commit passwords, API keys, access tokens, personal data, or generated secrets.

## Development

This is currently a static HTML, CSS, and JavaScript project.

1. Fork the repository or create a feature branch.
2. Make your changes in a focused branch.
3. Run the site locally with `python -m http.server 8000` from the repository root.
4. Test the affected pages at desktop and mobile widths.
5. Check keyboard navigation, visible focus, and reduced-motion behavior when changing interactions or animations.
6. Review your diff and remove debug code before submitting.

## Commit messages

Use short, descriptive messages. Suggested prefixes:

- `feat:` — new functionality
- `fix:` — bug fix
- `docs:` — documentation
- `style:` — formatting or visual-only changes
- `refactor:` — code structure without intended behavior changes
- `test:` — tests or checks
- `chore:` — maintenance

## Pull requests

- Explain the problem and the solution.
- Link related issues when applicable.
- Include screenshots or a short recording for visual changes.
- List the checks you ran and anything you could not test.
- Keep each pull request focused on one logical change.

A maintainer will review the change before it is merged. Opening a pull request does not guarantee acceptance.

## Reporting bugs

Use the bug report issue template. Include steps to reproduce, expected behavior, actual behavior, browser/device details, and screenshots where useful. Do not include secrets or private data.

## Code of conduct

All contributors are expected to follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
