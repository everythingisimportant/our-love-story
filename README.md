# Our Love Story

A vanilla HTML/CSS/JavaScript romantic website for Nhật and Nguyệt.

## Preview

Open `index.html` directly in a browser:

```powershell
Start-Process .\index.html
```

Live GitHub Pages link:

```text
https://everythingisimportant.github.io/our-love-story/
```

## Customize

- Replace names in `index.html`: search for `Nhật` and `Nguyệt`.
- Replace relationship date in `js/main.js`: update `relationshipStart`.
- Replace placeholder copy in `index.html`: search for `PLACEHOLDER TEXT`.
- Replace images in `assets/images/` while keeping the same filenames:
  - `hero-placeholder.jpg`
  - `gallery-1.jpg`
  - `gallery-2.jpg`
  - `gallery-3.jpg`
  - `gallery-4.jpg`

## Features

- Sticky glass navbar with mobile menu.
- Light/dark theme toggle saved in `localStorage`.
- Full-screen animated hero with typewriter text and floating hearts.
- Days-together counter from `2022-02-14`.
- Responsive 2x2 gallery with hover overlay and lightbox.
- Timeline reveal animations with `IntersectionObserver`.
- CSS envelope love letter interaction.
- Decorative music player UI.
- Click heart-burst effect and subtle parallax.

## Deploy To GitHub Pages

This project is already pushed to GitHub and GitHub Pages is enabled:

```text
https://github.com/everythingisimportant/our-love-story
https://everythingisimportant.github.io/our-love-story/
```

If republishing from another machine later:

```powershell
gh repo create our-love-story --public --source . --remote origin --push
gh api repos/:owner/our-love-story/pages -X POST -f source.branch=main -f source.path=/
```

If the Pages command says Pages already exists, enable it in GitHub:

1. Open the repository on GitHub.
2. Go to `Settings > Pages`.
3. Choose `Deploy from a branch`.
4. Select branch `main` and folder `/root`.

## Screenshot Placeholder

Add a screenshot here after deployment:

```markdown
![Our Love Story preview](assets/images/screenshot.png)
```
