---
sidebar_position: 6
title: Contribute to Taskmate AI
slug: /technical-guides/contributing
---

Base contributions on `master`. Follow the [contribution guide](https://github.com/sugan-raja/myPA-AI-Python/blob/master/CONTRIBUTING.md) and the [code of conduct](https://github.com/sugan-raja/myPA-AI-Python/blob/master/CODE_OF_CONDUCT.md).

## Pull request checklist

1. Fork the repository.
2. Create a branch from `master`.
3. Follow [PEP 8](https://peps.python.org/pep-0008/) for Python changes.
4. Add docstrings to new functions.
5. If the change adds a dependency, update `requirements.txt`.
6. Update the docs for each behavior change.
7. Run the [tests](technical-guides/testing.md) for Python changes.
8. Build the site for documentation changes. See the [site build guide](https://github.com/sugan-raja/myPA-AI-Python/blob/master/website/README.md).
9. Fix test failures that your change causes before you submit it.
10. If you use an LLM, add attribution in the pull request and related comments.
11. Open a pull request with a description and the checks you ran.

If you find a security issue, use the private contact in the [security policy](https://github.com/sugan-raja/myPA-AI-Python/blob/master/SECURITY.md). Do not report the issue in a public tracker.
