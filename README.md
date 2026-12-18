# YD Indian Music Academy website

The website of YD Indian Music Academy: every page, every image, video and sound file, and
all the code that makes the buttons, menus, videos and forms work. It is a static site: no
database, no sign-in and no build step.

GitHub: https://github.com/devopsamman/indiandanceacademy

## Open it on your computer

```
cd /Users/madebyamman/YDINDIANMUSIC
python3 serve.py
```

Then open **http://127.0.0.1:8080**. Press Ctrl+C in the terminal to stop it.
To use another port: `python3 serve.py 3000`.

Don't double-click the `.html` files. The site only works when `serve.py` (or Vercel) serves it.

## What is in this folder

| Path | What it is |
|---|---|
| `index.html`, `404.html` | The home page and the "page not found" page. |
| `about/`, `education/`, `guruji/`, ... | One folder per page, each with an `index.html`. |
| `assets/` | The code (`.js`), the design (`styles-kE7bDhcs.css`) and the site's own images. |
| `media/` | Photos, videos, the logo and the ambience sound. |
| `og-image.jpg` | The picture shown when the site is shared on WhatsApp, Facebook, etc. |
| `enquire/category-dance__course-kathak.html` and similar | One saved copy for each course link (`/enquire?category=Dance&course=Kathak`), also in `free-trial/`. |
| `enquire/all-courses.html`, `free-trial/all-courses.html` | The general pages for `/enquire` and `/free-trial`. Do not rename them to `index.html`: Vercel would then show them for every course link. |
| `vercel.json` | Settings for hosting on Vercel. |
| `serve.py` | Small local web server that runs the site on your computer. |
| `.gitignore`, `.vercelignore` | Keep `backup/` off GitHub, and `README.md` and `serve.py` off the live site. |
| `backup/` | Only on your computer, never uploaded: earlier versions of the site, for undoing changes. |

## Pages

| Address | Page |
|---|---|
| `/` | Home: opening screen, courses, community, showcase videos, contact |
| `/about` | About |
| `/education` | Education / learning pathway |
| `/guruji` | Our Instructor (Suman Kumar) |
| `/studio-recording` | Studio Recording |
| `/free-trial` | Free trial class form (sends by WhatsApp) |
| `/feedback` | Feedback & ratings form (sends by WhatsApp) |
| `/enquire?category=…&course=…` | Course enquiry (6 categories, 22 courses) |
| anything else | 404 page |

## Where to edit things

The site is a compiled React app. The code has been formatted so it is readable. To change
text, change it between the backticks (`` `like this` ``) and save.

| To change | Edit this file in `assets/` |
|---|---|
| Phone numbers, email, WhatsApp, address, **list of courses** | `index-j8Eehyj1.js`, around line 19420 |
| Top menu and mobile menu | `index-j8Eehyj1.js`, around line 19600–19700 |
| Footer | `index-j8Eehyj1.js`, around line 19700–19820 |
| Page titles and descriptions shown in Google | `index-j8Eehyj1.js`, around line 19850 onward |
| Free trial, Studio Recording page text | `index-j8Eehyj1.js` (search for the text) |
| **Home page** (all sections, header, footer) | `index.html` in the main folder: plain HTML, edit the text directly. Design: `assets/home.css`. Menu, sound button and video strip: `assets/home.js`. |
| Header on the other pages | `assets/site.css` (shows six links on one line from 1280px; menu button below) |
| About page | `about-Ck7X2JWv.js` |
| Education page | `education-CDxOgbzd.js` |
| Instructor page | `guruji-Cm7cbbkq.js` |
| Course enquiry page | `enquire-B-qrNIxA.js` |
| Free trial form, and the WhatsApp message it sends | `free-trial-CF9Fht-c.js` (the message is built near line 65) |
| Feedback page, and the WhatsApp message it sends | `feedback-BitDgwkB.js` (the message is built near line 82) |
| **Which WhatsApp number the forms send to** | `index-j8Eehyj1.js`, line with ``function ks(e, t = `919354439057`)``. Change the number there (country code 91, no + or spaces). It is also the number used by the other "WhatsApp" buttons that send a ready-made message. |
| Colours (`--gold`, `--midnight`, `--ivory`, `--terracotta`) | `styles-kE7bDhcs.css`, around line 4480 |

The quickest way to find something: search the whole folder for the exact words you see on
the page.

To swap a photo or video, replace the file in `media/` and keep the same file name.

**Each page also has a saved HTML copy.** That copy is what shows for the split second
before the code loads. After you edit the code, the page shows your new version. The
browser console then logs a React warning (#418) because the HTML copy still has the old
text. The warning is harmless. To make it go away, make the same text change in that
page's `.html` files too.

## Intro screen

The home page opens with a full-screen intro: a 10-second loop of the Nataraja video plays
muted and on repeat as the background, with "Enter the Academy" as the only button. There are
no video controls, and visitors can't click the video. Pressing "Enter the Academy" opens a gold
ring from the button that reveals the website. The intro shows once per browser session.

- `media/intro-loop-1080-v2.mp4`: Full HD (5.8 MB), used on tablets and computers.
- `media/intro-loop-720-v2.mp4`: 720p (2.5 MB), used on phones.
- `media/intro-poster.jpg`: the first frame, shown while the video loads.
- The style is in `<style id="yd-intro-style">` and the markup and script are in
  `<div id="yd-intro">` at the top of `index.html`.

The original 54-second file `introvideo.mp4` stays on your computer only; it isn't uploaded.
To use a different clip, replace the two MP4 files and the poster, keeping the same names.

## Home page

The home page (`index.html`) is a hand-built page. It doesn't use the app code, so it loads
fast and every word can be edited directly in the file. Sections, top to bottom: video
intro, header, hero, the six-step journey (marked Sa, Re, Ga, Ma, Pa, Dha), courses, studio,
singing preparation, community, showcase photos and performance videos, events, contact,
footer. Photos keep temple-arch frames; colours are maroon, kohl, ivory and brass.

## Sharing and search (SEO)

Every page has its title, description and share tags. Shared links show `og-image.jpg`
(1200×630, academy logo and name), so WhatsApp, Facebook and others show a picture,
title and description. The share tags use the address `https://indiandanceacademy.vercel.app`.
If you add your own domain, replace that address in all `.html` files.
WhatsApp remembers a link's preview for a while after it's first shared, so changes can take
time to appear there.

## Font

The whole site uses **Josefin Sans** from Google Fonts. To change it, edit all three places:
- `assets/styles-kE7bDhcs.css`: `--font-sans`, `--default-font-family` and `.font-display`
  (the headings);
- the Google Fonts link in `assets/index-j8Eehyj1.js` (search for `fonts.googleapis.com/css2`);
- the same link in every `.html` page.

## WhatsApp button

A green WhatsApp button sits in the bottom-right corner of every page, and opens a chat
with +91 93544 39057 (`https://wa.me/919354439057`). It is added at the end of each `.html`
page (`<a id="whatsapp-widget" …>`), with its style in `<style id="whatsapp-widget-style">`
in the page's `<head>`. That style also moves the sound button to the left of the WhatsApp
button. To change the number, replace `919354439057` in the widget link on every page.

## How the forms work

There is no sign-in and no database. Both forms check what the visitor typed, then open
WhatsApp with a ready-made message to the academy (9354439057). The visitor presses Send in
WhatsApp. On a phone this opens the WhatsApp app; on a computer it opens WhatsApp Web or the
desktop app.

- **Free trial form:** student name, contact, email (optional), course and message.
- **Feedback form:** star rating, name (optional), course or category (optional) and feedback.

## Putting it live with Vercel

1. In Vercel, choose **Add New → Project** and import the GitHub repository
   `devopsamman/indiandanceacademy`.
2. Leave the settings as they are: framework preset **Other**, no build command, root
   directory `./`.
3. Press **Deploy**.

`vercel.json` already handles the page addresses and the course links. Every page, link and
button works there, along with the menus, the videos, photos and sound, the call, email and
WhatsApp buttons, and both forms. The only outside service the site uses is Google Fonts.

**To update the live site later:** edit the files, then commit and push to GitHub. Vercel
publishes every push to the `main` branch automatically.

After you have your final web address, put the full address in front of `/og-image.jpg` in
the pages' `og:image` and `twitter:image` tags (for example
`https://yourdomain.com/og-image.jpg`), so WhatsApp and Facebook show the picture when the
link is shared.
