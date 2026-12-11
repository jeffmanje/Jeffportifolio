# Geoffrey Njihia — Professional IT Portfolio

A responsive single-page portfolio for an independent network and systems engineer. Built with Next.js, TypeScript, Tailwind CSS and Lucide React. No database or backend is required.

## Requirements

- Node.js 20.9 or later
- npm
- Visual Studio Code (recommended)

## Run locally

1. Extract the ZIP file.
2. Open the extracted folder in Visual Studio Code.
3. Open **Terminal → New Terminal**.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

## Important: update contact information

Before publishing, update the placeholder contact information in these files:

- `app/page.tsx`
- `components/ContactForm.tsx`
- `components/Footer.tsx`

Replace:
- `your-email@example.com` with your actual professional email.
- `+254 7XX XXX XXX` with your displayed phone number.
- `+2547XXXXXXXX` / `2547XXXXXXXX` with your phone number in international format without spaces or the plus sign in the WhatsApp URL.

The contact form uses a `mailto:` action. It opens the visitor's email application and does not send data to a server. To collect submissions directly on the website, connect a hosted form provider later.

## Update content

- Edit services, skills, technologies, project entries and process steps in `data/portfolio.ts`.
- Edit the page structure and About section in `app/page.tsx`.
- Edit colours and spacing in `tailwind.config.ts` and `app/globals.css`.
- Change the page title and SEO metadata in `app/layout.tsx`.

Only publish project details, client names and results that you are authorised to share. Add more project entries to `data/portfolio.ts` when you have verified information.

## Production build

Run:

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel.
3. Select **Add New → Project**.
4. Import the GitHub repository.
5. Keep the detected Next.js build settings.
6. Select **Deploy**.

No environment variables are required for the default version.
