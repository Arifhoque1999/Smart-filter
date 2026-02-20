# React + TypeScript 
# Dynamic Filter Component System (React + TypeScript)

## 📌 Overview
This project implements a **reusable, type-safe dynamic filter system** that can be integrated with any data table.  
Users can dynamically add multiple filter conditions and filter data in real time.

---

## 🚀 Features
- Dynamic filter builder (add/remove filters)
- Supports multiple field types:
  - Text, Number, Date (range)
  - Single Select, Multi Select
  - Boolean
- Dynamic operator selection based on field type
- Client-side filtering with AND logic
- Nested object filtering (e.g. `address.city`)
- Real-time table updates
- Type-safe implementation using TypeScript

---

## 🛠️ Tech Stack
- React 18
- TypeScript
- Vite
- Plain CSS (easily extendable to Material UI)

---

## 📂 Project Structure
## 📂 Project Structure

src/
├─ components/
│ ├─ filters/
│ └─ table/
├─ config/
├─ data/
├─ types/
├─ utils/
└─ App.tsx

<img width="1916" height="1005" alt="image" src="https://github.com/user-attachments/assets/88b12572-03bb-4c2a-b198-b7f611fc26be" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/50ef0fda-1cfa-48d4-9fc6-7b222634b700" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/ad91a044-0209-4519-af28-60914a0a7a4d" />

---

## ⚙️ Setup Instructions
```bash
npm install
npm run dev

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
