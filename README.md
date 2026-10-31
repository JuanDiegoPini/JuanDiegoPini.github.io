# Juan Diego — Portfolio Website

Responsive, bilingual (English / Spanish) personal portfolio built with HTML, CSS and vanilla JavaScript. No framework, installation or build process is required.

## Local preview

Open `index.html` in a browser or run a local static server:

```powershell
py -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy with GitHub Pages

1. Create a **public** repository named `JuanDiegoPini.github.io` under the `JuanDiegoPini` GitHub account.
2. Put `index.html`, `styles.css`, `script.js`, `README.md`, `.nojekyll` and the `assets` directory at the **root** of the repository.
3. Commit and push to `main`.
4. In **Settings → Pages**, select **Deploy from a branch**, then **main** and **/(root)**, and save, if not automatically configured.
5. Visit `https://juandiegopini.github.io/` after publishing.

## Customize

- All content and project links: `index.html`.
- Theme, layout and responsive styles: `styles.css`.
- EN / ES translation switch, mobile menu, scroll effects: `script.js`.
- Social sharing image (LinkedIn / other platforms): `assets/social-preview.png`.
- Browser tab icon: `assets/favicon.svg`.

This static site does not require API keys or credentials. Do not commit private information.

Note: The Red Team vs Blue Team SSH Lab is marked as *publishing in progress* because its GitHub repository was empty at the time of site preparation. When its code is published, replace the pending notice with a link to `https://github.com/JuanDiegoPini/red-blue-team-ssh-lab`.
