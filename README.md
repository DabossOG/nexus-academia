# Nexus Academia

A mobile-first academic PDF library, starting with FUTMinna.

This is the initial frontend. It uses sample data only. There is no database, login or file storage yet.

## Tech

- React 18 and Vite 5, plain JavaScript
- Plain CSS in one file, system fonts, no extra libraries
- Hosting: Cloudflare Pages. Code: GitHub.

## Project structure

```
nexus-academia/
  index.html
  package.json
  vite.config.js
  .gitignore
  .node-version
  public/
    favicon.svg
  src/
    main.jsx
    App.jsx
    styles.css
    data/
      sampleData.js
    components/
      Header.jsx
      Footer.jsx
      Logo.jsx
      Icons.jsx
      Section.jsx
      SearchBox.jsx
      UniversityCard.jsx
      MaterialCard.jsx
```

## Run it in GitHub Codespaces (from a phone)

1. On github.com, create a new repository named `nexus-academia` and tick "Add a README file".
2. On the repository page, tap Code, then Codespaces, then "Create codespace on main".
3. In the Codespace, create each file from the structure above and paste its contents.
   (Create a file by typing its full path, for example `src/components/Header.jsx`.)
4. Open the terminal and run:

   ```
   npm install
   npm run dev
   ```

5. A "Ports" notification appears for port 5173. Tap "Open in Browser" to see the site.
6. Commit and push your files with the Source Control panel.
7. Stop the Codespace when you finish: Command Palette, then "Codespaces: Stop Current Codespace".
   The free plan has a monthly limit, so do not leave it running.

## Build

```
npm run build
```

The finished site is created in the `dist` folder.

## Deploy to Cloudflare Pages

1. In the Cloudflare dashboard, go to Workers & Pages, then create a Pages project and connect the GitHub repository.
2. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
3. If the build asks for a Node version, add the environment variable `NODE_VERSION` with the value `20`.
4. Every push to the main branch deploys automatically.

## Before launch

- Replace the placeholder email in `src/App.jsx`.
- Review the Disclaimer text.
- Replace `src/data/sampleData.js` with real data.
