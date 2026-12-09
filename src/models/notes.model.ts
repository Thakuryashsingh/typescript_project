import mongoose from "mongoose";

export const noteSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    content:{
        type: String,
        required: true
    }
})

const noteModel = mongoose.model("notes", noteSchema)
export default noteModel
