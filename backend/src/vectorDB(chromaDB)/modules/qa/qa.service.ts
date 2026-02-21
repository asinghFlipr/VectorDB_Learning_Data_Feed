import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { QA } from "./schemas/qa.schema";
import { CreateQaDto } from "./dto/create-qa.dto";
import { ChromaService } from "./chroma.service";
import { randomUUID } from "crypto";

@Injectable()
export class QaService {
  constructor(
    @InjectModel(QA.name) private qaModel: Model<QA>,
    private chromaService: ChromaService,
  ) { }

  async create(createQaDto: CreateQaDto) {
    // 1️⃣ Save in MongoDB (source of truth)
    const qa = await this.qaModel.create(createQaDto);

    // 2️⃣ Store embedding in Chroma Cloud
    await this.chromaService.addQA(
      randomUUID(),
      createQaDto.question,
      createQaDto.answer,
      createQaDto.difficulty,
      createQaDto.topic,
    );

    return qa;
  }

  async search(query: string) {
    return this.chromaService.search(query);
  }

  async semanticSearch(query: string) {
    return this.chromaService.semanticSearch(query);
  }
}