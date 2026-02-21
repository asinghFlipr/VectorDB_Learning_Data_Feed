import { Injectable } from "@nestjs/common";
import { extractPdfText } from "../utils/pdf.util";
import { cleanText } from "../utils/clean.util";
import { chunkText } from "../utils/chunk.util";
import { ChromaService } from "../chroma/chroma.service";

@Injectable()
export class NotesService {
  constructor(private readonly chromaService: ChromaService) {}

  async processPdf(buffer: Buffer) {
    const rawText = await extractPdfText(buffer);
    const cleanedText = cleanText(rawText);
    const chunks = chunkText(cleanedText, 500, 100);

    await this.chromaService.addDocuments(chunks);

    return chunks.length;
  }
}