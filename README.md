Welcome to NASA-Pulse!

A NASA Astronomy Picture of the Day (APOD) viewer built with Vite and vanilla JavaScript. Fetches and displays a new astronomy image, video, or explanation from NASA's public API every day.



## Features

- Fetches the daily Astronomy Picture of the Day from NASA's public APOD API
- Supports all media types: images, direct video files, and embedded YouTube videos
- Dark, space-themed UI with custom CSS clip-path decorations
- Automatic timeout and retry handling for slow or unreliable API responses
- Fully responsive layout, decorative elements hidden on mobile
- Continuous deployment via GitHub Actions — every push to main automatically rebuilds and redeploys the live site

## Tech stack

- JavaScript (vanilla, no framework)
- Vite — build tool and dev server
- HTML/CSS
- NASA APOD API
- GitHub Actions + GitHub Pages for CI/CD

## Running locally

1. Clone the repo:
git clone https://github.com/Stashm10/NASA-Pulse.git
cd NASA-Pulse

2. Install dependencies:
npm install

3. Get a free NASA API key at api.nasa.gov and create a .env file in the project root:
VITE_NASA_API_KEY=your_actual_key_here

4. Start the dev server:
npm run dev

5. Open the local URL shown in your terminal (usually http://localhost:5173).

## Deployment

This project deploys automatically. Every push to main triggers a GitHub Actions workflow that builds the site with Vite and publishes it to GitHub Pages. No manual deployment steps needed.

## License

This project is for educational purposes and uses NASA's public APOD API.
