import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { GraphQLModule } from "@nestjs/graphql";
import { join } from "path";
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthModule } from "./auth/auth.module";
import { ConfigModule } from "@nestjs/config";
import { QaModule } from "./vectorDB(chromaDB)/modules/qa/qa.module";
import { ChromaModule } from "./pdfQA/chroma/chroma.module";
import { NotesModule } from "./pdfQA/notes/notes.module";
import { RagModule } from "./pdfQA/rag/rag.module";
import { GeminiModule } from "./pdfQA/llm/gemini.module";

@Module({
  imports: [
    MongooseModule.forRoot("mongodb://localhost:27017/todo-app"),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(
        process.cwd(),
        process.env.NODE_ENV === 'production'
          ? 'dist/schema.gql'
          : 'src/schema.gql',
      ),
      csrfPrevention: true,
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      introspection: true,
      context: ({ req, res }) => ({ req, res }),
    }),
    ChromaModule,
    NotesModule,
    RagModule,
    GeminiModule,
    AuthModule,
    QaModule
  ],
})

export class AppModule { }