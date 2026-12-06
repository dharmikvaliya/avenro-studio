# Avenro Studio

A responsive portfolio for Jenu Patel, founder and designer. React renders the portfolio, Express serves the site and inquiry API, and MongoDB stores form submissions through Mongoose.

## Run on Windows

Install Node.js 22.12+ (or Node.js 24 LTS). Extract the ZIP and open a terminal inside the folder containing package.json.

```powershell
npm ci
npm run build
npm start
```

Open http://localhost:4000. The project galleries, email, WhatsApp, and Instagram work without connecting a database.

## Enable the inquiry form

1. Start a local MongoDB server or set up a MongoDB Atlas database with a database user and network access.
2. Run `Copy-Item .env.example .env` in PowerShell.
3. Edit MONGODB_URI in .env. The example points to a local MongoDB instance. Set an Atlas connection string with an explicit database name if using Atlas.
4. Restart the app with `npm start`. The form appears when the database is connected.

Submissions are stored in the database's inquiries collection. View them with MongoDB Compass or Atlas Data Explorer. The app does not send email notifications. Limit database access to the people responsible for inquiries.

## Develop locally

Run `npm run api` in one terminal and `npm run dev` in another. Open the URL Vite displays. Build again before using `npm start` to preview changes. If you change API port 4000, also update the proxy target in vite.config.js.

## Update the portfolio

- Edit the projects and contact details in src/main.jsx. The supplied address contained gamil.com, so the site uses jenishpadashala12@gmail.com. Confirm the inbox before sharing the portfolio.
- Replace the cropped sample images in public/work with original project exports when available. Publish only client work approved for public display.
- The founder visual in public/founder.webp is an edited portrait.
- The Instagram link uses the founder handle jenu_patel786.
