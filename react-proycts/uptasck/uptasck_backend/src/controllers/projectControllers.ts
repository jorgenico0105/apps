import type { Request,Response } from "express"
import Project from "../models/Projects"

export class ProjectController{
  
    static createProyect=async(req:Request,res:Response)=>{
        const project=new Project(req.body) 
        //Asigna manager
        project.manager=req.user.id
        
        try {
            await project.save()
            res.send('Project created!')
        } catch (error) {
            console.log(error)
        }
    }
    static getAllProjects=async(req:Request,res:Response)=>{
        try {
            const projects=await Project.find({
                $or:[
                    {manager: {$in:req.user.id}},
                    {team: {$in: req.user.id}}
                ]
            })
            res.json(projects)
        } catch (error) {
            console.log(error)
        }
    
    }
    static getProjectById=async(req:Request,res:Response)=>{
        const {id}=req.params
        console.log(id)
        try {
            const project=await Project.findById(id).populate('tasks')
            if(!project){
                const error= new Error ('Proyect not found')
                return res.status(404).json({error:error.message})
            }
            if(project.manager.toString() !== req.user.id.toString() && !project.team.includes(req.user.id)){
                const error= new Error ('Proyect no valid')
                return res.status(404).json({error:error.message})
            }
            res.json(project)
        } catch (error) {
            console.log(error)
        }
    }
    static updateProject=async(req:Request,res:Response)=>{
        const {id}=req.params
        try {
            const project=await Project.findByIdAndUpdate(id,req.body)
            await project.save()
            res.send('Proyect updated!')
            if(!project){
                const error= new Error ('Proyect not found')
                return res.status(404).json({error:error.message})
            }
            if(project.manager.toString() !== req.user.id.toString()){
                const error= new Error ('Jusst manager can update project')
                return res.status(404).json({error:error.message})
            }
        } catch (error) {
            console.log(error)
        }
    }
    static deleteProject=async(req:Request,res:Response)=>{
        const {id}=req.params
        try {
            const project=await Project.findById(id)
           
            if(!project){
                const error= new Error ('Proyect not found')
                return res.status(404).json({error:error.message})
            }
            if(project.manager.toString() !== req.user.id.toString()){
                const error= new Error ('Action not valid')
                return res.status(404).json({error:error.message})
            }
            await project.deleteOne()
            res.send('Proyect deleted')
        } catch (error) {
            console.log(error)
        }
    }
}