# SCIQUS Website / Mobile Frontend Task

A responsive static dashboard built with plain HTML, CSS and JavaScript.

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. For a local development server, run `python -m http.server 5500` in this folder and visit `http://localhost:5500`.

## Files
- `index.html` — semantic page structure and six required content areas.
- `style.css` — desktop/tablet/mobile responsive styling.
- `script.js` — mobile navigation, featured carousel, progress slider, quote switcher and button feedback.

## Assignment coverage
1. Image/visual carousel: featured story panel with previous/next controls.
2. Text block: welcome and workspace information.
3. Interactive element: featured carousel controls.
4. Static content: summary cards and recent activity.
5. Two buttons: Explore features and Get started.
6. Interactive slider: weekly goal range control updates progress.

## Notes
- The visual hero artwork is CSS-generated, so no image assets are required.
- Google Fonts are loaded from the web; system sans-serif fallbacks are included.
- Replace the sample dashboard content with your own details if required before submission.


## Functional interactions (updated)
- New Project and Get Started open a project form; submitting adds the project to Recent Activity and updates the project count.
- Profile avatar and profile menu open account/workspace actions.
- Account settings opens an editable form and updates the displayed greeting name for the current session.
- Notifications opens a panel and Mark all as read clears the notification indicator.
- Explore Features and Help Center open useful in-app dialogs.
- Load More Activity adds a new activity item.
- Activity options opens an explanatory dialog.
- Changes are demo-only and are not saved to a backend or database.
