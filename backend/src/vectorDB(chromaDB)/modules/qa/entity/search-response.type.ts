import { Field, Float, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class MatchType {
  @Field()
  question: string;

  @Field()
  answer: string;

  @Field()
  topic: string;

  @Field(() => Float)
  difficulty: number;

  @Field(() => Float, { nullable: true })
  similarityScore?: number;
}

@ObjectType()
export class SearchResponseType {
  @Field()
  query: string;

  @Field(() => [MatchType])
  topMatches: MatchType[];
}

// For semantic search
@ObjectType()
export class SimilarQuestion {
  @Field()
  question: string;

  @Field()
  answer: string;

  @Field()
  topic: string;

  @Field(() => Float)
  difficulty: number;

  @Field(() => Float, { nullable: true })
  similarityScore?: number;
}

@ObjectType()
export class SemanticSearchResponse {
  @Field()
  searchQuery: string;

  @Field(() => [SimilarQuestion])
  top2ClosestResults: SimilarQuestion[];
}