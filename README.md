# Nyagoko Secondary School Alumni

## Publish on GitHub Pages
1. Extract this ZIP. Open index.html for a local preview.
2. In your GitHub repository, upload the 20 HTML files, sw.js, app.webmanifest and the entire assets folder together. Keep index.html at the root. The README is optional. Do not upload the ZIP itself. If replacing another site, keep a backup first.
3. Commit to main. Under Settings → Pages, select Deploy from a branch, main, / (root), then Save.
4. Follow the published link in Pages. Check the menu, gallery, directions, mobile view and card download.

No build command, package manager, custom domain or secret is required. All site assets use relative paths. Verify photo permissions, school details and contact numbers before public launch. School contact details are separate from the alumni office.

## Configure live information
Use the separate offline editor to load assets/settings.js, edit approved entries and export a replacement. Alternatively edit the file with a plain text editor, keeping all property names in double quotes. Preserve the punctuation and quotes. All settings are public. Never put passwords, API secrets, private contacts or unapproved profiles here.

- alumniEmail accepts an authorised association email. When blank, the visitor selects the recipient.
- whatsapp accepts an approved international number with digits only. When blank, the button opens the WhatsApp share picker.
- newsletterURL, registrationURL and donationURL accept verified HTTPS links to hosted services. When blank, the site provides message drafts and accepts no payments. The registration link opens a separate service. Local fields are not forwarded automatically.
- leaders, members, events and stories accept arrays of records. Replace [] with records following the shapes below. Use approved information only. Dates should use Kenya time with the +03:00 offset.

    "leaders": [{"name":"Full name","role":"Role","bio":"Approved biography"}],
    "members": [{"name":"Public display name","year":2000,"profession":"Profession"}],
    "events": [{"title":"Event name","start":"2030-01-20T10:00:00+03:00","place":"Venue"}],
    "stories": [{"title":"Story title","body":"Approved article text"}]

The example records above are documentation only. Upcoming dates populate the calendar and homepage countdown. No future date is presumed. The homepage figures count the published content. Project progress tracks the visitor's planning checklist during the current visit. The downloaded PNG is a keepsake, not a credential. There is no account system, private directory, payment processor or data collection backend.

## Maintenance
Edit the HTML files for page text. Shared design and behaviour live in assets/style.css and assets/site.js. assets/0.jpg is the logo. assets/1.jpg through assets/6.jpg are the album. If you replace photographs, update descriptions and captions. The site search reads assets/search.js, a static index. Update this file to match substantive text changes. Members are searched separately on the Directory page.

News and success stories share one page. School sources are linked on About and Leadership. The directions button uses the supplied Google Maps destination. Confirm current accommodation, reporting dates, admission options, leadership and school contacts with the school directly.


## Signature edition
The fee is KSh 500. No renewal schedule is assumed. M-Pesa is pending and payment status is never simulated. Do not insert credentials in any public file. Financial contributions are separate from membership. Only the registration request and personal card are available until the association supplies live services.

Keep the separate content editor on your own device. It edits public settings and exports a file. Upload the replacement settings.js in assets, not the editor. The editor can also populate honours, jobs and business listings.

The app manifest and service worker support installation and cached access on compatible HTTPS browsers. Open each updated site online first. Browser installation options vary. Offline copies may retain older information. The memory wall is per browser on this device and is not a secure store. The Kiswahili guide covers joining and navigating to contacts or events. Full pages are in English.

Additional styling and behaviour are in assets/signature.css and assets/signature.js. Replacing an earlier site requires updating both assets and HTML. No edits to GitHub account settings are required if the repository already serves its root on Pages.
