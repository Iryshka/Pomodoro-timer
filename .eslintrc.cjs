module.exports = {
  parser: '@typescript-eslint/parser', // lets ESLint understand TypeScript
  parserOptions: {
    ecmaVersion: 2026,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  plugins: ['react', '@typescript-eslint', 'react-hooks'],
  extends: [
    'eslint:recommended',               // basic JS rules
    'plugin:react/recommended',         // React rules
    'plugin:react-hooks/recommended',   // React Hooks rules
    'plugin:@typescript-eslint/recommended', // TypeScript rules
    'prettier',                         // disables ESLint rules that conflict with Prettier
  ],
  settings: {
    react: { version: 'detect' },       // automatically detect React version
  },
  rules: {
    // optional custom rules
    'react/react-in-jsx-scope': 'off',  // not needed in Vite
    '@typescript-eslint/explicit-module-boundary-types': 'off',
  },
};
