
import { transporter } from "../config/nodemailer"
import { Types } from 'mongoose';
import User from "../models/User";

interface Iemail{
    email:string,
    name:string,
    token:string
}
interface IMail{
    email:string,
    name:string
}
interface INote{
    email:string,
    name:string,
    task:string,
    note:Types.ObjectId
}


export class AuthEamil{
    static sendConfirmationEmil=async(user:Iemail)=>{
        await transporter.sendMail({
            from: 'Uptask <admin@uptak.com>',
            to:user.email,
            subject:'Uptask Confirm your Account',
            text:'Uptask Confirm your Account ',
            html:`<p>Hello ${user.name}, you create your Uptask Account, almost ready! Confirm your Account</p>
            <p>Click in the link Below</p>
            <a href="${process.env.FRONTEND_URL}/auth/confirm-account">Confirm Account</a>
            <p>Enter the code : <b>${user.token}</b></p>
            <p>This code expires in 10 min</p>
            `
        })
    }
    static sendPasswordResetToken=async(user:Iemail)=>{
        await transporter.sendMail({
            from:'Uptask <admin@uptak.com',
            to:user.email,
            subject:'Uptask Reset your password',
            text:'Uptask Reset your password',
            html:`<p>Hello ${user.name}, you request for reset your password</p>
            <p>Check instructions on the link below</p>
            <a href="${process.env.FRONTEND_URL}/auth/new-password">Change Password</a>
            <p>Enter the code : <b>${user.token}</b></p>
            <p>This code expires in 10 min</p>
            `
        })
    }
    static sendTeamMember=async(user:IMail)=>{
        await transporter.sendMail({
            from: 'Uptask <admin@uptak.com>',
            to:user.email,
            subject:'Added to project',
            text:'You were added to a project',
            html:`<p>Hello ${user.name}, you were added to a project</p>
            <p>Enter your profile and you will see the project and your tasks</p>
            <p>Wonderfull day!</p>
            `
        })
    }
    static sendNoteTask=async(user:INote)=>{
        const editor=await User.findById(user.note)
        console.log(editor)
        await transporter.sendMail({
            from: 'Uptask <admin@uptak.com>',
            to:user.email,
            subject:'Note Added',
            text:'Note added',
            html:`<p>Hello ${user.name}, ${editor.name} writte a note on your task ${user.task}</p>
            <p>Wonderfull day!</p>
            `
        })
    }
}