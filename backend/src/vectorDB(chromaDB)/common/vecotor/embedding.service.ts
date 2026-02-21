// import { Injectable, InternalServerErrorException } from "@nestjs/common";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// @Injectable()
// export class EmbeddingService {
//   private genAI: GoogleGenerativeAI;

//   constructor() {
//     const apiKey = process.env.GEMINI_API_KEY;

//     if (!apiKey) {
//       throw new Error("GEMINI_API_KEY is missing in .env file");
//     }

//     this.genAI = new GoogleGenerativeAI(apiKey);
//   }

//   async createEmbedding(text: string): Promise<number[]> {
//     try {
//       // ✅ Correct Gemini embedding model
//       const model = this.genAI.getGenerativeModel({
//         model: "embedding-001",
//       });

//       // ⭐ IMPORTANT: For embeddings, pass string directly (NOT content.parts)
//       const result = await model.embedContent(text);

//       const embedding = result.embedding.values;

//       if (!embedding || embedding.length === 0) {
//         throw new Error("Empty embedding returned from Gemini");
//       }

//       return embedding;
//     } catch (error) {
//       console.error("Gemini Embedding Error:", error);
//       throw new InternalServerErrorException(
//         "Failed to generate embeddings using Gemini",
//       );
//     }
//   }
// }