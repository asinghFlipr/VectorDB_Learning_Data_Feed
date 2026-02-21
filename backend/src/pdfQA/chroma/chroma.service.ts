import { Injectable } from "@nestjs/common";
import { getChromaClient } from "../../vectorDB(chromaDB)/config/chroma.config";

@Injectable()
export class ChromaService {
  private collectionName = "notes_collection";

  async getCollection() {
    const client = getChromaClient();
    return client.getOrCreateCollection({
      name: this.collectionName,
    });
  }

  async addDocuments(chunks: string[]) {
    const collection = await this.getCollection();

    const ids = chunks.map((_, i) => `chunk-${Date.now()}-${i}`);

    await collection.add({
      documents: chunks, // Chroma auto-embeds
      ids,
    });
  }

  async semanticSearch(query: string) {
    const collection = await this.getCollection();

    const results = await collection.query({
      queryTexts: [query], // auto embedding
      nResults: 5,
    });

    return results.documents?.[0] || [];
  }
}