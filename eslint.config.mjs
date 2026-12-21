import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
const config=[
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "make-photos.cjs"] },
  ...nextVitals,
  ...nextTypescript,
  { rules: { "@next/next/no-img-element": "off" } }
];
export default config;
