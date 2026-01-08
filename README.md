# React + Vite + Tailwind CSS Boilerplate

A modern, minimal boilerplate for building React applications with Vite and Tailwind CSS v4.

## Tech Stack

- **React 19** - The library for web and native user interfaces
- **Vite 7** - Next generation frontend tooling
- **Tailwind CSS 4** - A utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd react-tailwind-boilerplate

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run update-deps` | Update core dependencies to latest versions |

## Updating Dependencies

This boilerplate includes a built-in update script to keep your core dependencies current:

```bash
npm run update-deps
```

This will check and update:
- Vite
- @vitejs/plugin-react
- Tailwind CSS
- @tailwindcss/vite
- React
- React DOM

## Project Structure

```
react-tailwind-boilerplate/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx          # Main App component
│   ├── index.css        # Tailwind CSS entry point
│   └── main.jsx         # Application entry point
├── scripts/
│   └── update-deps.cjs  # Dependency update script
├── index.html
├── package.json
├── vite.config.js       # Vite + Tailwind configuration
└── README.md
```

## Tailwind CSS v4

This project uses Tailwind CSS v4 with the new Vite plugin. The setup is minimal:

**vite.config.js:**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**src/index.css:**
```css
@import "tailwindcss";
```

That's it! No `tailwind.config.js` needed for basic usage.

### Customizing Tailwind

To customize Tailwind, you can use CSS-based configuration in your `index.css`:

```css
@import "tailwindcss";

@theme {
  --color-primary: #3b82f6;
  --font-display: "Inter", sans-serif;
}
```

See the [Tailwind CSS v4 documentation](https://tailwindcss.com/docs) for more details.

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## License

MIT
