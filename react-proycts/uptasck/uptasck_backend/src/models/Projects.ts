import mongoose,{Schema,Document,PopulatedDoc,Types} from "mongoose";
import Task, { TaskInterface } from "./Task";
import { IUser } from "./User";

export interface ProjectInterface extends Document  {
    projectName:string;
    clientName:string;
    description:string;
    tasks: PopulatedDoc<TaskInterface & Document>[]
    manager:PopulatedDoc<IUser & Document>
    team:PopulatedDoc<IUser & Document>[]
}

const ProjectSchema: Schema = new Schema({
    projectName:{
        type:String,
        required:true,
        trim:true,
    },
    clientName:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
        trim:true,
    },
    tasks:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Task'
        }
    ],
    manager:{
        type:mongoose.Schema.Types.ObjectId,
            ref:'User'
    },
    team:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'User'
        }
    ],
},{timestamps:true})
ProjectSchema.pre('deleteOne',{document:true,query:false},async function () {
    const projectId = this._id
    if(!projectId) return 
    await Task.deleteMany({project:projectId})
})

const Project = mongoose.model<ProjectInterface>('Project',ProjectSchema)

export default Project