import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { getChromaClient } from "../../config/chroma.config";

@Injectable()
export class ChromaService {
    private collectionName = "qa_collection";

    // ❌ No EmbeddingService needed anymore

    async addQA(
        id: string,
        question: string,
        answer: string,
        difficulty: number,
        topic: string,
    ) {
        const chromaClient = getChromaClient();

        const collection = await chromaClient.getOrCreateCollection({
            name: this.collectionName,
        });

        // ⭐ Hybrid searchable document (VERY IMPORTANT)
        const searchableText = `
    Topic: ${topic}.
    Difficulty: ${difficulty}.
    Question: ${question}
  `;

        await collection.add({
            ids: [id],
            documents: [searchableText], // ← semantic + metadata awareness
            metadatas: [
                {
                    question,
                    answer,
                    difficulty,
                    topic,
                },
            ],
        });
    }

    async search(query: string) {
        try {
            const chromaClient = getChromaClient();

            const collection = await chromaClient.getOrCreateCollection({
                name: this.collectionName,
            });

            const results = await collection.query({
                queryTexts: [query], // using Chroma default embedding
                nResults: 2, // ⭐ TOP 2 similar questions
                include: ["documents", "metadatas", "distances"],
            });

            // Clean structured response
            const matches =
                results.metadatas?.[0]?.map((meta: any, index: number) => ({
                    question: meta.question,
                    answer: meta.answer,
                    topic: meta.topic,
                    difficulty: meta.difficulty,
                    similarityScore: results.distances?.[0]?.[index], // lower = better
                })) || [];

            return {
                query,
                topMatches: matches,
            };
        } catch (error) {
            console.error("Chroma search Error:", error);
            throw new InternalServerErrorException(
                "Failed to search similar questions from ChromaDB",
            );
        }
    }

    async semanticSearch(query: string) {
        try {
            const chromaClient = getChromaClient();

            const collection = await chromaClient.getOrCreateCollection({
                name: this.collectionName,
            });

            const lowerQuery = query.toLowerCase();

            // 🔹 Step 1: Extract topic (you said you will give correct topic like "reactjs")
            let topic: string | null = null;
            if (lowerQuery.includes("reactjs")) topic = "reactjs";
            else if (lowerQuery.includes("javascript")) topic = "javascript";

            // 🔹 Step 2: Extract difficulty range
            const rangeMatch = lowerQuery.match(
                /(\d+(?:\.\d+)?)\s*(?:to|-)\s*(\d+(?:\.\d+)?)/
            );

            let whereClause: any = undefined;

            // 🔥 PRE-SEMANTIC FILTER BUILDING (STRICT DB FILTER)
            if (topic && rangeMatch) {
                const min = parseFloat(rangeMatch[1]);
                const max = parseFloat(rangeMatch[2]);

                whereClause = {
                    $and: [
                        { topic: topic },
                        { difficulty: { $gte: min } },
                        { difficulty: { $lte: max } },
                    ],
                };
            } else if (topic) {
                // Only topic filter
                whereClause = { topic: topic };
            }

            console.log("Pre-Semantic WHERE Filter:", whereClause);

            // 🔹 Step 3: Semantic search ONLY on pre-filtered dataset
            const results = await collection.query({
                queryTexts: [query], // semantic ranking still happens
                nResults: 5, // get top 5 from filtered subset
                where: whereClause, // ⭐ PRE FILTER APPLIED HERE
                include: ["metadatas", "distances"],
            });

            const topMatches =
                results.metadatas?.[0]?.map((meta: any, index: number) => ({
                    question: meta.question,
                    answer: meta.answer,
                    topic: meta.topic,
                    difficulty: Number(meta.difficulty),
                    similarityScore: results.distances?.[0]?.[index],
                })) || [];

            // 🔹 Step 4: Return top 2 closest AFTER semantic ranking
            const top2ClosestResults = topMatches.slice(0, 2);

            return {
                searchQuery: query,
                appliedPreFilter: whereClause,
                totalFilteredSemanticResults: topMatches.length,
                top2ClosestResults,
            };
        } catch (error) {
            console.error("Semantic Search Error:", error);
            throw new InternalServerErrorException(
                "Failed to perform semantic search",
            );
        }
    }
}