# Developer Documentation

## Project Name
Pickleball Academy

## Project Structure

- index.html: Main website and lesson content.
- index.css: Website styling and responsive layout.
- index.js: Quiz, checklist, and progress functionality.
- data.json: Website lesson information.
- manifest.json: PWA configuration.
- service-worker.js: Offline caching.
- userData.json: Example user progress structure.
- promo.html: Project information page.

## JavaScript Functionality

### Quiz
The quiz uses a JavaScript array of questions.
Users select an answer and receive immediate feedback.

### Progress Tracking
The practice checklist uses localStorage to save
completed activities.

### Service Worker
The service worker caches website files during installation
and retrieves cached files when the user is offline.

## PWA Configuration

The manifest provides the application name, display mode,
theme color, and starting page.

## Image Requirements

Images must be stored in the images folder using the
exact filenames referenced in index.html.

## Running the Project

Run the website using Visual Studio Code Live Server.

A local web server is required for service worker registration.
