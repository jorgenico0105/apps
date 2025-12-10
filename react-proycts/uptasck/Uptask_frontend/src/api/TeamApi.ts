import api from "@/lib/axios";
import { isAxiosError } from "axios";
import { ProjectType, TeamMember, TeamMemberForm, teamMembersSchema } from "../types";

export async function findUserByEmail({projectId,formData}:{projectId:ProjectType['_id'], formData:TeamMemberForm}) {
    try {
        const url=`/projects/${projectId}/team/find`
        const {data}=await api.post(url,formData)
        console.log(data)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function addUserById({projectId,id}:{projectId:ProjectType['_id'], id:TeamMember['_id']}) {
    try {
        const url=`/projects/${projectId}/team`
        console.log(url);
        const {data}=await api.post<string>(url,{id})
        
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function getProjectTeam(projectId:ProjectType['_id']) {
    try {
        const url=`/projects/${projectId}/team`
        
        const {data}=await api.get(url)
        const result=teamMembersSchema.safeParse(data)
        if(result.success){
            
            return result.data
        }
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function deleteProjectTeam({porjectId,userId}:{porjectId:ProjectType['_id'],userId:TeamMember['_id']}) {
    try {
        const url=`/projects/${porjectId}/team/${userId}`
        
        const {data}=await api.delete<string>(url)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}