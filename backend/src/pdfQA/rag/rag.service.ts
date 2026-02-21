import { Injectable } from "@nestjs/common";
import { ChromaService } from "../chroma/chroma.service";
import { GeminiService } from "../llm/gemini.service";

@Injectable()
export class RagService {
  constructor(
    private readonly chromaService: ChromaService,
    private readonly geminiService: GeminiService,
  ) {}

  async askQuestion(question: string): Promise<string> {
    const similarChunks =
      await this.chromaService.semanticSearch(question);

    const context = similarChunks.join("\n\n");

    const prompt = `
You are a study assistant.
Answer ONLY from the provided context.
If the answer is not in context, say "Not found in notes".

Context:
${context}

Question:
${question}
`;

    return this.geminiService.generateAnswer(prompt);
  }
}