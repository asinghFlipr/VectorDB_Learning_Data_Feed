import { CloudClient } from "chromadb";

let client: CloudClient | null = null;

export const getChromaClient = (): CloudClient => {
  if (!process.env.CHROMA_API_KEY) {
    throw new Error(
      "CHROMA_API_KEY is missing. Make sure .env is loaded correctly.",
    );
  }

  if (!client) {
    client = new CloudClient({
      apiKey: process.env.CHROMA_API_KEY!,
      tenant: process.env.CHROMA_TENANT!,
      database: process.env.CHROMA_DATABASE!,
    });
  }

  return client;
};