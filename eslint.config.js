import js from "@eslint/js";
import globals from "globals";

export default [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaversion: 2024,
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.es2021,
                lucide: "readonly",
            },
        },
        rules: {
            "no-unused-vars": "warn",
            "no-console": "off",
            "no-undef": "error",
            eqeqeq: "error",
            curly: "error",
        },

    },

    {
        ignores: ["dist/", "node_modules/"],
    },
];