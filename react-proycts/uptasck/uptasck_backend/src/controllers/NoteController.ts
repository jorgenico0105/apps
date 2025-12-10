import type { Response, Request } from 'express'; 
import { Types } from 'mongoose';// Importa ObjectId
import Note, { INote } from '../models/Note';
import Task from '../models/Task';
import { AuthEamil } from '../mails/AuthEmail';

export class NoteController {
    static createNote = async (req: Request<{ idTask: string }, {}, INote>, res: Response) => {
        try {
            const { content } = req.body;
            const { idTask } = req.params;
            const taskObjectId = new Types.ObjectId(idTask);
            const task = await Task.findById(taskObjectId)
            const note = new Note();
            note.content = content;
            note.task = taskObjectId; 
            note.createdBy=req.user.id
            task.notes.push(note.id)   
            console.log(note) 
            await Promise.allSettled([note.save(),task.save()])
            AuthEamil.sendNoteTask({
                email: req.user.email,
                name: req.user.name,
                task:task.name,
                note:note.createdBy,
            })
            res.send('Note created!')
        } catch (error) {
            res.status(500).json({ message: 'Error cretaing the note', error });
        }
    }
    static getNote = async (req: Request<{ idTask: string }, {}, INote>, res: Response) => {
        const { idTask } = req.params;
        const taskObjectId = new Types.ObjectId(idTask);
        const taskCom = await Task.findById(taskObjectId)
        try {
           const notes = await Note.find({task:taskCom.id})
           res.json(notes)
        } catch (error) {
            res.status(500).json({ message: 'Error cretaing the note', error });
        }
    }
    static deleteNote = async (req: Request<{ noteId:Types.ObjectId,idTask: Types.ObjectId  }, {}, INote>, res: Response) => {
        const { noteId,idTask } = req.params;
        const task = await Task.findById(idTask)
        const note = await Note.findById(noteId)
        task.notes=task.notes.filter(note=>note.id.toString()!== noteId.toString())
        if(!note){
            const error = new Error('Note not found')
            return res.status(404).json({error:error.message})
        }
        if(note.createdBy.toString()!== req.user.id.toString()){    
            const error = new Error('Not valid action')
            return res.status(404).json({error:error.message})
        }
        try {
           await Promise.allSettled([note.deleteOne(),task.save()
           ])
           res.send('Note deleted')
        } catch (error) {
            res.status(500).json({ message: 'Error cretaing the note', error });
        }
    }
}
