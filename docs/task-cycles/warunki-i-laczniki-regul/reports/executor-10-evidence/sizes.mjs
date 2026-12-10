// Prints the size of each function over 120 lines and each file in the given files, as the size rule counts.
import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: [
    {
      files: ["**/*.{ts,tsx}"],
      languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
      rules: {
        "max-lines-per-function": ["error", { max: 120, skipBlankLines: true, skipComments: true }],
        "max-lines": ["error", { max: 1, skipBlankLines: true, skipComments: true }],
      },
    },
  ],
});
const results = await eslint.lintFiles(process.argv.slice(2));
for (const r of results) for (const m of r.messages) console.log(`${r.filePath.split(/[\\/]/).pop()}:${m.line}: ${m.message}`);
