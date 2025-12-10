import { ProjectType, TeamMember } from "../types"

export const isManager=(managerId:ProjectType['manager'],userId:TeamMember['_id'])=>{
    return managerId===userId
}