import { Module } from "@nestjs/common";
import { RagResolver } from "./rag.resolver";
import { RagService } from "./rag.service";
import { ChromaModule } from "../chroma/chroma.module";
import { GeminiModule } from "../llm/gemini.module";

@Module({
  imports: [ChromaModule, GeminiModule],
  providers: [RagResolver, RagService],
})
export class RagModule {}