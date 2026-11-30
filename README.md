# Our December Countdown

A small, self-contained advent calendar website. It is plain HTML, CSS and JavaScript, so it works on GitHub Pages without a build step.

## What is in this folder

```text
index.html          the page
style.css           the design
script.js           the 24 days of content + the calendar logic
assets/images/      one placeholder image per day
assets/audio/       a placeholder sound for the audio days
.nojekyll           tells GitHub Pages not to run Jekyll
```

## 1. Test it on your Mac first

Open Terminal, go to this folder, and run:

```bash
cd "/Users/rberzins/Desktop/Advent Calendar"
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

Do not double-click `index.html` directly. Browsers sometimes block local files or show the code as text. The local server avoids that.

**Before December 1, the real version will show every door as locked.** That is intentional: the calendar unlocks one door per day. If you want to preview all 24 doors now, temporarily change `CONFIG.unlockAll` to `true`, reload the page, and then change it back to `false` before you send the link. The separate **Advent Calendar Test** folder is the safer place to test the design.

## 2. Personalise it

Open `script.js` and change:

- `CONFIG.name` — her name.
- `CONFIG.year` — the year the calendar is for.
- `CONFIG.unlockAll` — leave `false` for the real calendar. Doors unlock one per day in December.
- `days` — the actual content for each day.

Replace every sentence in `[square brackets]`. The sample text is only there so you can see how the layout works.

### Photos

1. Put your photos in `assets/images/`.
2. In `script.js`, change the day's `image` path, for example:

```js
image: "assets/images/day-02.jpg",
alt: "Us at the Christmas market",
```

You can keep the `.svg` placeholders or replace them with `.jpg`, `.png` or `.webp` files. Just make sure the path in `script.js` matches the filename exactly.

### Audio

1. Record a voice note on your phone.
2. Export it as `.mp3` or `.m4a`.
3. Put it in `assets/audio/`.
4. Change the day's `audio` path, for example:

```js
audio: "assets/audio/day-05.m4a",
```

The file `assets/audio/placeholder.wav` is only a soft test tone.

### Content types

Each day in `days` can use one of these types:

- `"text"` — a written note.
- `"photo"` — an image, a story and an optional caption.
- `"audio"` — a voice note.
- `"link"` — a button that opens a song or video.
- `"voucher"` — a little redeemable card.
- `"list"` — a short list of lines.

## 3. Put it on GitHub Pages

1. Go to GitHub and create a **new public repository**. Name it something like `advent-calendar`.
2. On the repository page, click **Add file → Upload files**.
3. Drag in **the contents of this folder**, not the folder itself. `index.html` must be at the top level of the repository, next to `style.css` and `script.js`.
4. Commit the files.
5. Go to **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Set the branch to `main` and the folder to `/ (root)`. Click **Save**.
8. Wait about a minute. GitHub will show the live URL.

The URL will be:

```text
https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/
```

If the repository is named exactly `YOUR-USERNAME.github.io`, the URL is just:

```text
https://YOUR-USERNAME.github.io/
```

## If you get a 404

Check these in order:

1. **Is `index.html` at the top level of the repo?** Not inside another folder.
2. **Is the filename exactly `index.html`?** All lowercase, no trailing space, no extra `_` at the end.
3. **Does the URL include the repo name?** Unless the repo is `username.github.io`, you must add `/repo-name/` to the end.
4. **Did you wait?** The first deployment can take 1–2 minutes.
5. **Hard refresh** the page with `Cmd + Shift + R`.

A common mistake on macOS is creating files with a trailing space in the name, such as `index.html `. GitHub will upload it, but Pages will not find it. Rename it to exactly `index.html`.

## Before you send it

Use this checklist:

- [ ] Every sentence in `[square brackets]` has been replaced.
- [ ] The photo days (2, 6, 10, 14, 18, 22) point to real photos.
- [ ] The audio days (5, 13, 20) point to real voice notes.
- [ ] `CONFIG.name` is correct.
- [ ] `CONFIG.unlockAll` is `false`.
- [ ] `CONFIG.showReset` is `false`.
- [ ] You tested the page with `python3 -m http.server`.
- [ ] You tested the live GitHub Pages link on your phone.
- [ ] You are ready for the first door to open on December 1.

## Privacy

GitHub Pages on a free account serves public repositories. Do not upload private photos, personal documents, or anything you would not be comfortable being public. If you want a private calendar, keep it local or use a private hosting service.

## A few content ideas for the 24 days

1. A song that reminds you of her.
2. A photo with the story behind it.
3. An open letter.
4. A date-night voucher.
5. A voice note.
6. A photo from the first time you met.
7. Five things you love about her.
8. A memory she has probably forgotten.
9. A video you want to watch together.
10. A photo of something small that reminds you of her.
11. A favour voucher.
12. A note for a hard day.
13. A voice note for the morning.
14. A halfway-there photo.
15. A song for walking home.
16. A film-night voucher.
17. Something you appreciate but rarely say.
18. A photo that makes you smile.
19. Reasons you are glad you met her.
20. A quiet voice note.
21. Something to watch together.
22. An almost-Christmas photo.
23. A note for the night before Christmas Eve.
24. The big finale: a whole day planned by you.

Made with love. ♥
