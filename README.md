# PennyPilot Website

This repository contains the source code for the official PennyPilot landing page and download portal. The website is engineered to provide a high-performance, accessible, and privacy-centric interface for the PennyPilot ecosystem.

The site is a single page: what the app does, what it sends over the network, what doesn't work yet, and how to install it. It is built with React 18, Vite and React Router, with plain CSS and self-hosted fonts. It has no analytics or cookies.

The page describes the Android release tagged `v2.0.0-alpha.2.8`. For a new release, check the feature and privacy claims in `src/pages/Home.jsx` and update `VERSION` in `src/links.js` so the source links match.

## Development Environment

### Prerequisites

- Node.js (Latest LTS version)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gkapelakos/Pennypilot-Website.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The local environment will be available at `http://localhost:5173`.

## Build and Deployment

To generate a production-optimized distribution:

```bash
npm run build
```

The compiled assets will be generated in the `dist/` directory, ready for implementation on any static hosting provider.

## License

This project is a component of the PennyPilot ecosystem and is distributed under the MIT License. Refer to the `LICENSE` file for full documentation.
