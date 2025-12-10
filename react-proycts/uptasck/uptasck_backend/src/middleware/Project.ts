import type {Request,Response,NextFunction} from 'express'
import type { ProjectInterface } from '../models/Projects'
import Project from '../models/Projects'

declare global{
    namespace Express{
        interface Request {
            project:ProjectInterface
        }
    }
}


export async function validateProjectExist(req:Request,res:Response,next:NextFunction) {
    try {
        const idTask=req.params.projectID
        const project = await Project.findById(idTask)
        if(!project){
            const error= new Error ('Proyect not found')
            return res.status(500).json({error:error.message})
        }
        req.project=project
        next()
    } catch (error) {
        res.status(500).json({error:'ERROR FATAL'})
    }
}