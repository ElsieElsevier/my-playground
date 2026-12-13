## Running it locally

You need [Node.js](https://nodejs.org/) installed.

git clone https://github.com/ElsieElsevier/my-playground.git
cd my-playground
npm install
npm run dev


Then open the address Vite prints (usually http://localhost:5173).

## Project structure

```
src/
├── pages/            One component per route: Hub, About, Lab, Writeup
├── components/       Shared UI: buttons, top bar, footer, icons
│   └── lab/          Lab components, each with its own CSS file
├── lab/              Project data, shared helpers and demo panels
│   └── demos/        The Arrangely demo form
├── content.js        Page text
└── index.css         Global styles: colors, fonts, base layout
```

## Routes

| URL | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/lab` | All projects |
| `/lab/:demoId` | One project's demo |
| `/projects/:demoId` | One project's write-up |

Unknown addresses redirect to `/lab`.