import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";

export default tseslint.config(
  // 1. Ignora las carpetas de producción para que no busque errores ahí
  { ignores: ["dist", "node_modules"] },

  // 2. Carga las configuraciones recomendadas de JS, TS y React
  js.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,

  // 3. Tus ajustes personalizados y la versión de React
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    languageOptions: {
      globals: globals.browser,
    },
    settings: {
      react: {
        version: "19.3.1", // <-- Esto elimina la advertencia de la terminal de raíz
      },
    },
    rules: {
      "react/react-in-jsx-scope": "off", // React 19 ya no te obliga a poner "import React" arriba
      "react/prop-types": "off",         // Desactivado porque ya usas TypeScript para los tipos
      "react/no-unescaped-entities": "off", // Permite comillas simples o dobles en textos JSX sin escapar
      "no-empty": ["error", { allowEmptyCatch: true }], // Permite bloques catch vacíos para lecturas seguras de localStorage
      "@typescript-eslint/no-explicit-any": "off", // Permite tipados dinámicos seguros
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "no-useless-assignment": "off",
    },
  }
);