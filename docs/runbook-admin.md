# Admin Guide
## How to manage your news website

---

## How to log in

1. Open your browser and go to:
   ```
   https://your-site.pages.dev/admin
   ```
   *(your developer will give you the exact link)*

2. Click **Login with GitHub**

3. The first time only, GitHub will ask you to authorise the app — click **Authorize**

4. You are now inside the **admin dashboard**

> You will need a GitHub account to log in. Your developer will set this up for you.

---

## How to write and publish a new article

### Step 1 — Start a new article
In the left sidebar, click **Articles** → then click the **New Article** button (top right).

---

### Step 2 — Fill in the article details

You will see a form with these fields:

---

**Title** *(required)*
The main headline of your article.
> Example: `City Council Approves New Park Budget`

---

**Date** *(required)*
Pick today's date. Articles are shown newest-first on the website.

---

**Author**
Your name or your team's name.
> Example: `John Smith` or `Editorial Team`

---

**Category** *(required)*
Choose the topic that best fits your article:
- Politics
- Technology
- Business
- Sports
- Health
- Entertainment
- World
- Local

---

**Excerpt** *(required)*
A short 1–2 sentence summary. This is shown on the article list pages — it is **not** the article itself, just a teaser to get readers to click.
> Example: `The city council voted 7-2 in favour of a $2.4 million budget for the new Riverside Park expansion, expected to open in Spring 2027.`

---

**Featured Image** *(recommended)*
The main photo for your article. It appears at the top of the article and on listing cards.

- Click **Choose an image** → **Upload**
- Select a photo from your computer
- Best size: landscape photo, at least 800 pixels wide
- Formats accepted: JPG, PNG, WebP

---

**YouTube Video ID** *(optional)*
If your article has a related YouTube video, paste only the video ID here — **not the full URL**.

How to find the ID: look at the YouTube link:
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
                                 ^^^^^^^^^^^
                              This part is the ID
```
So you would paste: `dQw4w9WgXcQ`

Leave this field empty if there is no video.

---

**Draft**
- **Checked (ticked)** = article is saved but NOT published — visitors cannot see it yet. Use this when you are still writing.
- **Unchecked** = article is live on the website.

---

**Body** *(the article content)*
Write your full article here. You have a toolbar at the top with:

| Button | What it does |
|--------|-------------|
| **B** | Bold text |
| *I* | Italic text |
| H1, H2, H3 | Headings (use H2 for section headings inside the article) |
| `"` | Quote block |
| List icon | Bullet list or numbered list |
| Link icon | Add a hyperlink |
| Image icon | Insert an extra image inside the article body |

---

### Step 3 — Publish

When you are happy with the article:

1. Make sure **Draft** is **unchecked**
2. Click the **Publish** button at the top right
3. The website will update automatically within **2–3 minutes**

---

## How to edit an existing article

1. In the sidebar, click **Articles**
2. You will see a list of all your articles
3. Click on the article you want to edit
4. Make your changes
5. Click **Publish** again to save

---

## How to save a draft (without publishing)

1. Fill in your article details
2. Make sure the **Draft** checkbox is **ticked/checked**
3. Click **Save** (not Publish)
4. The article is saved — you can come back to it later
5. When ready to go live: untick **Draft** → click **Publish**

---

## How to delete an article

1. Open the article
2. Click the three-dot menu (⋮) or the **Delete** button at the top
3. Confirm deletion

> **Note:** Deleted articles cannot be recovered easily. If you just want to hide an article, tick the **Draft** checkbox instead of deleting.

---

## Tips for good articles

**Images**
- Use landscape (wider than tall) photos for best results
- Avoid very dark or very busy photos — they are hard to read text over
- Make sure you have the right to use the photo (your own photo, licensed stock, or public domain)

**Excerpts**
- Keep it under 2 sentences
- Tell the reader what happened — don't use "Click here to find out more"
- Good: `"The government announced a $500 million infrastructure plan targeting roads and bridges across five districts."`
- Not good: `"Read this article to learn more about what happened."`

**Article body**
- Use H2 headings to break up long articles into sections
- Short paragraphs are easier to read on mobile
- Proofread before publishing — there is no spell-checker built in

---

## Common questions

**I published an article but I can't see it on the website yet**
→ Wait 2–3 minutes. The website rebuilds automatically after every publish.

**I made a mistake in a published article**
→ Click on the article in the admin, fix the text, click Publish again. The website will update in 2–3 minutes.

**I accidentally published — can I un-publish?**
→ Yes. Open the article, tick the **Draft** checkbox, and click Publish. The article will be hidden from visitors.

**The admin page is not loading**
→ Make sure you are using the correct link. Contact your developer.

**I forgot my GitHub password**
→ Go to https://github.com and use **Forgot password**.

---

---

## Features your readers will see

Here is a quick overview of what the site now offers so you can explain it to your audience.

**Dark mode**
Readers can click the moon icon in the top-right corner to switch between light and dark display. Their choice is remembered the next time they visit.

**Reading time**
Every article shows an estimated reading time (e.g. "5 min read") so readers know what to expect before clicking.

**Share buttons**
Each article has share buttons for WhatsApp, Twitter/X, and Facebook — so readers can easily spread your stories.

**Related articles**
At the bottom of every article, readers see 2–3 more articles from the same category, keeping them on the site longer.

**Search**
Readers can search all past articles using the search bar in the header or by visiting `/search`. It works without any server — results are instant.

**RSS feed**
Readers who use news apps or RSS readers can subscribe at `/rss.xml` to get new articles automatically.

**Newsletter**
If your developer has set up the newsletter, a signup form appears on the homepage. Subscribers receive your articles by email.

**Breaking news banner**
If there is an urgent story, your developer can enable a red "BREAKING" banner at the top of every page with one config change.

**Comments**
If your developer has set up comments, a comment section appears below every article where readers can discuss the story.

---

## Need help?

Contact your developer at the email address they gave you.
