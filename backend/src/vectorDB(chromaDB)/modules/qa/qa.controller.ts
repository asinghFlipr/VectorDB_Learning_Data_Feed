import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { QaService } from "./qa.service";
import { CreateQaDto } from "./dto/create-qa.dto";

@Controller("qa")
export class QaController {
  constructor(private readonly qaService: QaService) {}

  @Post()
  create(@Body() dto: CreateQaDto) {
    return this.qaService.create(dto);
  }

  @Get("search")
  search(@Query("q") query: string) {
    return this.qaService.search(query);
  }
}