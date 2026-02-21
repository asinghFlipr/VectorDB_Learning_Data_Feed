import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { QaService } from "./qa.service";
import { CreateQaDto } from "./dto/create-qa.dto";
import { SearchResponseType, SemanticSearchResponse } from "./entity/search-response.type";

@Resolver()
export class QaResolver {
  constructor(private readonly qaService: QaService) { }

  // Mutation to store Q&A (Mongo + Chroma)
  @Mutation(() => String)
  async createQA(
    @Args("question") question: string,
    @Args("answer") answer: string,
    @Args("difficulty") difficulty: number,
    @Args("topic") topic: string,
  ) {
    await this.qaService.create({ question, answer, difficulty, topic });
    return "Q&A stored in MongoDB + Chroma Cloud";
  }

  // Query for semantic search (from Chroma)
  @Query(() => SearchResponseType)
  async search(@Args("query") query: string) {
    return this.qaService.search(query); // ⭐ NO stringify
  }

  @Query(() => SemanticSearchResponse)
  async semanticSearch(@Args("query") query: string) {
    return this.qaService.semanticSearch(query);
  }
}