import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  schema: "http://localhost:4000/graphql",
  documents: ["src/graphql/**/*.graphql"],
  generates: {
    "./src/generated/": {
      preset: "client",
      plugins: [],
      config: {
        enumsAsTypes: true,
        useTypeImports: true, // 🔥 THIS FIXES THE ERROR
      },
    },
  },
};

export default config;