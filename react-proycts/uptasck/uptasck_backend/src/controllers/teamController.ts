import {Response,Request} from 'express'
import User from '../models/User'
import Project from '../models/Projects'
import { AuthEamil } from '../mails/AuthEmail'

export class TeamMemberComponenet{
    static findMember=async(req:Request,res:Response)=>{
        const {email}=req.body
        //Find user
        const user = await User.findOne({email}).select('_id email name')
        if(!user){
            const error = new Error('User not found')
            return res.status(500).json({error:error.message})
        }
        res.send(user)
    }
    static addMember=async(req:Request,res:Response)=>{
        const {id}=req.body
        const user = await User.findById(id).select('id email name')
        if(!user){
            const error = new Error('User not found')
            return res.status(401).json({error:error.message})
        }
        if(req.project.team.some(team=>team.toString() === user.id.toString())){
            const error = new Error('User already registered')
            return res.status(409).json({error:error.message})
        }
        
        AuthEamil.sendTeamMember({
            email: user.email,
            name: user.name,

        })
        req.project.team.push(user.id)
        await req.project.save()
      
        res.send('User added!')
    }
    static removeMember=async(req:Request,res:Response)=>{
        const {userId}=req.params
        if(!req.project.team.some(team=>team.toString() === userId)){
            const error = new Error('User not exist in project')
            return res.status(409).json({error:error.message})
        }
        req.project.team=req.project.team.filter(team=>team.toString() !== userId )
        await req.project.save()
        res.send('User removed!')
    }
    static getMembers=async(req:Request,res:Response)=>{
        const project = await Project.findById(req.project.id).populate({
            path:'team',
            select:'id name email'
        })
        res.json(project.team)
    }
}