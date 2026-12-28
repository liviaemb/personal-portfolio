import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
const config = [
  ...next,
  ...ts,
  { ignores: [".wrangler/**", "test-results/**", "playwright-report/**", "allure-report/**", "allure-results/**"] },
];
export default config;
