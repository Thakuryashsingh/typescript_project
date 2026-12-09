
import type { InferSchemaType, HydratedDocument } from "mongoose";
import { noteSchema } from "../models/notes.model.js";

export type Note = InferSchemaType<typeof noteSchema>
export type NoteDocument = HydratedDocument<Note>