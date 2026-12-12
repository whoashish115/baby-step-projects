<p align="center">
  <img src="screenshots/1.png" alt="Terminal Portfolio Banner" width="100%">
</p>

<h1 align="center">Terminal Portfolio</h1>

<p align="center">
  A retro terminal-inspired personal portfolio built with Next.js.
  It presents developer information through an interactive console interface, ASCII art output, theme switching, and playful command-driven navigation.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-13-black?logo=next.js" alt="Next.js 13">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React 18">
  <img src="https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Animation-figlet%20%2B%20console%20UI-7C3AED" alt="Console UI">
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="MIT License">
</p>

<p align="center">
  <a href="#overview">Overview</a> |
  <a href="#features">Features</a> |
  <a href="#commands">Commands</a> |
  <a href="#tech-stack">Tech Stack</a> |
  <a href="#project-structure">Structure</a> |
  <a href="#getting-started">Getting Started</a> |
  <a href="#screenshots">Screenshots</a> |
  <a href="#deployment-notes">Deployment Notes</a>
</p>

## Overview

Terminal Portfolio is a single-page portfolio experience wrapped in a fake terminal UI.
Instead of traditional cards and hero sections, visitors interact with the site through console commands to explore the developer profile, theme options, projects, skills, and external links.

The main experience is powered by:

- `components/Terminal.jsx` for the interactive console
- `data/global.js` for the command data, fonts, themes, and welcome text
- `components/Preloader.jsx` for the startup loading overlay
- `components/Seo.jsx` for metadata and page shell behavior

The result is a playful but functional portfolio that feels like an old-school command-line system with a modern frontend polish.

## Features
- Command-driven navigation instead of a standard portfolio layout.
- Built with `react-console-emulator`.
- Custom prompt styling and auto-resizing terminal input.
- Click-to-focus terminal interaction.
- Show an about section.
- List technologies and skills.
- Display project highlights.
- Open the live GUI portfolio in a new tab.
- Open the GitHub repository in a new tab.
- Print text with `echo`.
- Clear the terminal with `clear` or `cls`.
- Create and browse simple virtual directories with `mkdir`, `ls`, and `cd`.
- Print large ASCII art with `figlet`.
- Browse available FIGlet fonts with `figlet-fonts`.
- Theme switching through `next-themes`.
- Multiple built-in terminal themes:
  - `default`
  - `ocean`
  - `electron`
  - `diamond`
  - `nucleus`
  - `hack`

## Commands

| Command | Description |
| --- | --- |
| `welcome` | Displays the welcome message. |
| `help` | Shows the available command list. |
| `about` | Prints a short developer bio. |
| `technologies` | Shows a list of technologies and proficiency levels. |
| `skills` | Shows a list of personal skills. |
| `projects` | Displays featured projects. |
| `gui` | Opens the live GUI portfolio in a new tab. |
| `editor` | Shows the preferred editor setup. |
| `repo` | Opens the GitHub repository in a new tab. |
| `clear` / `cls` | Clears the terminal output. |
| `themes` | Lists available terminal themes. |
| `set-theme <name|index>` | Changes the active terminal theme. |
| `figlet-fonts` | Lists available FIGlet fonts. |
| `figlet <text> <font>` | Prints text in ASCII art. |
| `cd <dir>` | Changes the virtual terminal directory. |
| `ls` | Lists virtual directory contents. |
| `mkdir <dir>` | Creates a virtual directory. |

Examples:

```text
help
themes
set-theme ocean
figlet Hello Standard
mkdir projects
cd projects
ls
```

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js 13 |
| UI | React 18 |
| Styling | Tailwind CSS 3 |
| Terminal UI | `react-console-emulator` |
| Typography / ASCII | `figlet` |
| Theme Management | `next-themes` |

## Project Structure

```bash
terminal-portfolio/
├── README.md
├── LICENSE
├── banner.png
├── config.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── components/
│   ├── Seo.jsx
│   ├── Preloader.jsx
│   └── Terminal.jsx
├── data/
│   └── global.js
├── pages/
│   ├── _app.js
│   ├── _document.js
│   └── index.js
├── public/
│   ├── index.html
│   ├── logo.svg
│   ├── manifest.json
│   ├── site.webmanifest
│   ├── robots.txt
│   ├── fonts/
│   └── screenshots/
├── screenshots/
│   ├── 1.png
│   └── 2.png
└── styles/
    └── globals.css
```

## Getting Started

### Prerequisites

- Node.js 16 or newer
- npm

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the portfolio at `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run start
```

## Screenshots

The repository includes preview images in `screenshots/`.

<table>
  <tr>
    <td align="center">
      <strong>Screenshot 1</strong><br><br>
      <img src="screenshots/1.png" width="420" alt="Terminal Portfolio screenshot 1">
    </td>
    <td align="center">
      <strong>Screenshot 2</strong><br><br>
      <img src="screenshots/2.png" width="420" alt="Terminal Portfolio screenshot 2">
    </td>
  </tr>
</table>

## Deployment Notes

- The app is built as a standard Next.js project and can be deployed on Vercel or any Node-friendly host.
- Update the values in `data/global.js` if you want to personalize the name, social links, or site title.
- The custom fonts under `public/fonts/` are required for the FIGlet command list and ASCII output.
- `config.json` is available for additional project configuration if you want to extend the experience.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Build the project for production. |
| `npm run start` | Start the production server. |
| `npm run lint` | Run ESLint. |

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Credits

Built by **Ashish Kumar**.
