# Zenith Safety Solutions website

Next.js 16, React 19 and Tailwind 4. Light and dark themes.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start
    npm run lint

## Before launch

1. **Set `LEADS_WEBHOOK_URL`** where the site is hosted. Until it is set, every form on the live site tells the visitor that the enquiry did not arrive and offers a WhatsApp message instead.
2. **Move the photos.** They load from `https://www.zss.co.in/assets/images`. If this build replaces that site, those files disappear with it. Copy the old `assets` folder into `public/` and set `IMAGES` in `lib/site.ts` to `/assets/images`.
3. **Check the course data** in `data/courses.ts`. Salary ranges and some durations are illustrative.
4. **Check contact details** in `lib/site.ts`. Every page reads them from there.

## Enquiries to a Google Sheet

1. In the Sheet: Extensions, Apps Script. Add:

        function doPost(e) {
          var d = JSON.parse(e.postData.contents);
          SpreadsheetApp.getActiveSheet().appendRow([
            new Date(), d.source, d.name, d.whatsapp, d.email, d.interest, d.message,
            d.education, d.experience, d.gulfInterest,
            (d.recommendedCourses || []).join(", "), (d.viewedCourses || []).join(", "),
            d.score, d.prize, d.coupon
          ]);
          return ContentService.createTextOutput("ok");
        }

2. Deploy as a web app. Execute as: you. Access: Anyone. Copy the URL.
3. Put `LEADS_WEBHOOK_URL=<that url>` in `.env.local`, and in the host's settings.

`source` says which form it came from: `contact`, `company`, `chat`, `career-plan`, `quiz`, or `course-<name>`.

## Design

- **Signs.** Every course has an ISO 7010 style safety sign, drawn in `components/Sign.tsx` and assigned in `data/fields.ts`. Red square is fire, yellow triangle is a hazard, green square is a safe condition, blue circle is a required action. Sign colours are used only on signs.
- **Colour.** Signal blue leads. Hi-vis yellow marks the main button on blue. Tokens are at the top of `app/globals.css`.
- **Type.** Overpass, which is based on road sign lettering.
- **Hero.** `components/SiteScene.tsx` is one SVG, cropped differently for phones and desktops.

## Where things are

- `data/courses.ts`: the courses. `data/fields.ts`: field and sign for each course.
- `lib/recommend.ts`: the suggestions on the homepage, fees page and career plan.
- `components/CourseBrowser.tsx`: search and filters. They live in the address, for example `/courses?field=fire`.
- `lib/lead.ts` and `lib/forward.ts`: sending enquiries, in the browser and on the server.

## Known limit

The quiz allows one try per IP address, but remembers it in memory only. It resets when the server restarts. Use a database or key-value store if the rewards need a firm limit.
