import { Request, Response } from "express";
import { Note } from "../notes/note.type.js";
import noteDaoInstance from "../dao/notes.dao.js";
import sendResponse from "../utils/response.utils.js";
import noteModel from "../models/notes.model.js";

export async function createNoteController(req: Request<{},{},Note>, res: Response){
    const { title, content } = req.body
    const newNote = await noteDaoInstance.createNote({title, content})
    sendResponse(res, 201, "Note created successfully...", newNote)
    console.log(newNote);
    
}

export async function getNoteController(req: Request<{ id: string }>, res: Response) {
    const { id } = req.params
    const note = await noteDaoInstance.getNoteById(id)
    if(!note){
        sendResponse(res, 404, "Note not found")
        return
    }
    sendResponse(res, 200, "Note retrived successfully",note)

}