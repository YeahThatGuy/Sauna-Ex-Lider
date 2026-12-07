# Sauna Ex-Lider

A lightweight, trilingual static website for Sauna Ex-Lider in Chișinău. The site is built with plain HTML, CSS, and JavaScript and can be hosted on GitHub Pages or any static web host.

## Run locally

Requirements: Node.js 20 or newer.

```sh
npm install
npm run dev
```

Vite prints a local URL to open in your browser. To make a production build:

```sh
npm run build
npm run preview
```

The deployable files are written to `dist/`.

## Publish with GitHub Pages

In the GitHub repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. Add a workflow that builds the project with `npm ci` and `npm run build`, then publishes the `dist/` directory using GitHub's Pages artifact and deployment actions. No server or environment variables are required for this brochure site.

## Contact and booking

The website links visitors to the business's public 999.md listing for current contact and booking details. Confirm the phone number and opening hours before adding them directly to the site.
