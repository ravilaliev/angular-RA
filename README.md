# GeoTrail — Travel Agency

A beginner-friendly Angular 21 university project with five pages.

## Run locally

1. Install Node.js 24 LTS if needed.
2. Extract the ZIP and open the GeoTrail-GitHub folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```bash
npm install
npm start
```

5. Visit http://localhost:4200 in your browser.
6. To stop the server, press Ctrl+C.

Production build: `npm run build`.

## Pages

- Home — / — introduction and popular tours.
- Tours — /tours — search and category filter.
- Tour Details — /tours/1 — route ID selects the specific tour.
- Booking — /booking — form, price calculation, validation and local reservation storage.
- Login — /login — demo login, logout and persistent login state.

Demo account:
- Email: student@geotrail.ge
- Password: travel123

This is a front-end classroom project. No real authentication server, payments or live agency bookings are implemented. Use sample information only. Data is stored in your browser's localStorage. The original design was created for this project, not imported from Figma.

## Required Angular topics

| Requirement | Where it is used |
|---|---|
| Directives | *ngFor lists tours; *ngIf conditionally shows messages and login/logout buttons |
| Services | travel.service.ts manages tours and bookings; auth.service.ts manages login/logout |
| Routing and navigation | app.routes.ts defines routes, routerLink navigates, router-outlet displays pages |
| Forms | FormsModule, ngModel, ngForm, validation in login and booking |
| User-initiated data processing | search, filter, booking totals and submission, login |
| Event binding | (ngSubmit) submits a form; (click) logs out |
| Data binding | {{ }} displays values; [src], [routerLink], [disabled] bind properties |

## File structure

- main.ts: starts Angular.
- app.ts and app.html: navigation, shared layout.
- app.routes.ts: page routes.
- travel.service.ts: tour data and local reservations.
- auth.service.ts: demonstration account logic.
- home, tours, details, booking and login: separate TypeScript and HTML files for every page.
- styles.css: all website styles.
- JPG/WebP files: local destination images.
- image-credits.txt: image sources and licenses.

## Upload to GitHub

Create a new empty repository on GitHub named travel-agency. Do not choose the option to initialize a README.

From the project folder, run the commands below, replacing YOUR_USERNAME with your GitHub username:

```bash
git init
git add .
git commit -m "Initial travel agency project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/travel-agency.git
git push -u origin main
```

For every real change you make later:

```bash
git add .
git commit -m "Describe the actual change"
git push
```

Possible improvements: add more tours, improve form validation, add a mobile navigation enhancement, or show booking history. Make real commits over the two-week project period. Do not fabricate earlier dates or publish personal data.

## Upload from your phone

Extract the ZIP in Files, open the extracted folder, and select all the individual files. In your GitHub repository in a browser, choose Add file > Upload files. If needed, request the desktop site. Select the extracted files, not the ZIP. Commit changes. Keep every file at the repository root; there are no nested source folders in this version.
