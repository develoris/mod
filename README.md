# ministryofdigital - Corporate Website Boilerplate

Professional Node.js + Express + EJS boilerplate for a responsive corporate website.

## Stack

- Node.js
- Express
- EJS (server-side rendering)
- Bootstrap 5
- Minimal vanilla JavaScript

## Project Structure

```text
mod-app/
  app.js
  package.json
  src/
    controllers/
      siteController.js
    routes/
      siteRoutes.js
    views/
      layouts/
        main.ejs
      partials/
        header.ejs
        navigation.ejs
        footer.ejs
      pages/
        home.ejs
        about.ejs
        services.ejs
        contact.ejs
        404.ejs
    public/
      css/
        main.css
      js/
        main.js
      images/
```

## Run Locally

```bash
npm install
npm run dev
```

Then open: `http://localhost:3000`

## Included Pages

- Home
- About
- Services
- Service Detail (`/services/:slug`)
- Contact

## Notes

- No database and no authentication.
- Easy to extend with new routes and page templates.
- You can add blog pages by creating a new route/controller and new EJS templates.
- Service data is centralized in `src/data/services.js` and rendered in both list and detail pages.
