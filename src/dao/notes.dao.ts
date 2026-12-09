import noteModel from "../models/notes.model.js";
import type NoteModel from "../models/notes.model.js";
import type { Note,NoteDocument } from "../notes/note.type.js";

class NoteDao{
    private noteModel : typeof NoteModel

    constructor(noteModel: typeof NoteModel){
        this.noteModel = noteModel
    }

    async createNote(note: Note):Promise<NoteDocument>{
        const newNote = await this.noteModel.create(note)
        return newNote
    }
    
    async getNoteById(id: String):Promise<NoteDocument | null>{
        const note = await this.noteModel.findById(id)
        return note
    }

    async listNote(): Promise<NoteDocument[]>{
        const note = await noteModel.find()
        return note
    }
}

const noteDaoInstance = new NoteDao(noteModel)
export default noteDaoInstance
