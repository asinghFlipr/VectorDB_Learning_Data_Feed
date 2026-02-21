import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ timestamps: true })
export class QA extends Document {
  @Prop({ required: true })
  question: string;

  @Prop({ required: true })
  answer: string;

  @Prop({ required: true })
  difficulty: number;

  @Prop({ required: true })
  topic: string;
}

export const QASchema = SchemaFactory.createForClass(QA);