import { Module } from "@nestjs/common";
import { NotesController } from "./notes.controller";
import { NotesService } from "./notes.service";
import { ChromaModule } from "../chroma/chroma.module";

@Module({
  imports: [ChromaModule],
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}