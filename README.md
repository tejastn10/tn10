<p align="center">
  <img src="logo.svg" alt="Logo">
</p>

# tn10 ☁️

![Node.js Version](https://img.shields.io/badge/Node.js-24%2B-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7%2B-007ACC?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19%2B-61DAFB?logo=react&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind%20CSS-v4%2B-00bcff?logo=tailwind-css&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16%2B-000000?logo=nextdotjs&logoColor=white)
[![Vercel Deployment](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)
![License](https://img.shields.io/badge/License-MIT-yellow?logo=open-source-initiative&logoColor=white)

**tn10** is my portfolio, blog and reading shelf, built with Next.js. It showcases projects, work and writing in a monochrome, paper-and-pixel editorial style.

---

## Features 🌟

- **Dynamic Content**: Showcases projects, skills, and blog posts dynamically.
- **Custom Animations**: Smooth transitions and modern animations enhance UX.
- **Responsive Design**: Fully optimized for desktops, tablets, and mobile devices.
- **Theming**: Built-in light and dark mode toggle.
- **Optimized Fonts**: Manrope, DM Sans, Geist Mono and Geist Pixel, loaded via `next/font`.
- **Effortless Deployment**: Designed for seamless deployment on Vercel.
- **Blogging**: Support for blogging (Markdown-based).

---

## Getting Started 🚀

### Prerequisites

Ensure you have the following installed:

- **Node.js**: v24 or later (see `.nvmrc`).
- **Package Manager**: `npm`

---

### Installation ⚙️

1. Clone the repository:  

   ```bash
   git clone https://github.com/tejastn10/tn10.git
   cd tn10
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:3000` to see tn10 in action.

---

### Deployment 📦

tn10 is designed to be deployed effortlessly on Vercel.

---

### Project Structure 📂

```bash
tn10/
├── blog/               # Directory for blogs
├── books/              # Directory for books
├── public/             # Static assets like images, fonts, and favicon
├── src/                # Main source code directory
│   ├── app/            # Next.js App directory (for routing, layouts, and pages)
│   ├── components/     # Reusable UI, icon and animation components
│   ├── containers/     # Page-specific container components
│   ├── constants/      # Application-wide constants (e.g., values, themes)
│   ├── data/           # Static or dynamic data (e.g., projects, resume info)
│   ├── utils/          # Utility functions for common operations
├── next.config.ts      # Next.js configuration file
├── tsconfig.json       # TypeScript configuration file
├── postcss.config.mjs  # PostCSS configuration for Tailwind CSS v4 (theme lives in globals.css)
├── .commitlintrc.yml   # Commitlint configuration to enforce commit message conventions
├── biome.json          # BiomeJS configuration for linting and code quality
├── .nvmrc              # Node version file to specify the Node.js version
├── package.json        # Dependencies and npm scripts
├── LICENSE.md          # License for the project
└── README.md           # Project documentation
```

---

## License 📜

This project is licensed under the MIT License. See the [LICENSE](LICENSE.md) file for details.

---

## Acknowledgments 🙌

- Named **tn10** — my initials, T N, which happen to rhyme with "ten." That's it, that's the story.
- Built with ❤️ and Next.js.
