import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { QA, QASchema } from "./schemas/qa.schema";
import { QaService } from "./qa.service";
import { QaController } from "./qa.controller";
import { ChromaService } from "./chroma.service";
// import { EmbeddingService } from "../../common/vecotor/embedding.service";
import { QaResolver } from "./qa.resolver";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: QA.name, schema: QASchema }]),
  ],
  controllers: [QaController],
  providers: [QaService, ChromaService, QaResolver],
})
export class QaModule {}