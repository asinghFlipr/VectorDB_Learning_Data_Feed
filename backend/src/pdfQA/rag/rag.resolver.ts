import { Resolver, Query, Args } from "@nestjs/graphql";
import { RagService } from "./rag.service";

@Resolver()
export class RagResolver {
  constructor(private readonly ragService: RagService) {}

  @Query(() => String)
  async askQuestion(
    @Args("question") question: string,
  ): Promise<string> {
    return this.ragService.askQuestion(question);
  }
}