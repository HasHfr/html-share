# HTML Share

Upload HTML files and share them with a link. Runs entirely on GitHub Pages.

- **Upload page:** https://hashfr.github.io/html-share/ (needs your GitHub token; nobody else can upload)
- **Shared links:** `https://hashfr.github.io/html-share/s/<id>/`, public, with a **Download** button
- **Expiry:** choose Forever, 1 day, 1 week, 1 month or a date. Expired links show "This link has expired" right away, and the files are deleted from the repo within the hour by the `Publish` workflow.

## First-time sign-in

1. Create a [fine-grained token](https://github.com/settings/personal-access-tokens/new) with access to **only** this repository and **Contents: Read and write**.
2. Open the upload page, paste the token, sign in. It's stored only in your browser.

## Notes

- The repo is public (free GitHub Pages needs that), so anyone browsing the repo can see every shared file. Don't upload anything secret.
- Uploaded pages run on the same domain as the upload page. Only upload HTML you trust: a malicious page could read the saved token, which can only write to this repo.
- GitHub pauses scheduled workflows after 60 days without repo activity. Uploading anything resumes it; expired links still show as expired in the meantime.
