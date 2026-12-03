import type { NextConfig } from "next";
import { withContentCollections } from "@content-collections/next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  experimental: {
    // `typescript` is the TS 6 API package, because typescript-eslint can't
    // load TS 7 yet. It has no `tsc` binary, so type-check through the API.
    // TS 7's `tsc` is still installed as `@typescript/native`. Remove this
    // (and the alias in package.json) once typescript-eslint supports TS 7.
    useTypeScriptCli: false,
  },
};

export default withContentCollections(nextConfig);
