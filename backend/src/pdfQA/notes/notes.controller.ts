import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import { NotesService } from "./notes.service";

@Controller("notes")
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post("upload-pdf")
  @UseInterceptors(
    FileInterceptor("file", {
      storage: memoryStorage(), // 🔥 CRITICAL FIX
      limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
      },
      fileFilter: (req, file, cb) => {
        if (file.mimetype !== "application/pdf") {
          return cb(new Error("Only PDF files are allowed"), false);
        }
        cb(null, true);
      },
    }),
  )
  async uploadPdf(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      return { message: "No file uploaded" };
    }

    // 🔍 Debug logs (keep temporarily)
    console.log("File name:", file.originalname);
    console.log("Mime type:", file.mimetype);
    console.log("File size:", file.size);
    console.log("Buffer length:", file.buffer?.length);

    const result = await this.notesService.processPdf(file.buffer);

    return {
      message: "PDF uploaded and indexed",
      chunksStored: result,
    };
  }
}