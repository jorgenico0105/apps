import api from "@/lib/axios";
import { DashBoardProjectSchema, ProjectFormData, ProjectType } from "../types";
import { isAxiosError } from "axios";



export async function createProject(formData:ProjectFormData) {
    try {
        const {data}=await api.post('/projects',formData)
        return data
    } catch (error) {
        console.log(error)
    }
}
export async function getProjects() {

    try {
        const {data}=await api('/projects')
        const res=DashBoardProjectSchema.safeParse(data)
        if(res.success){
            return res.data
        }
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function getProjectbyId(id:ProjectType['_id']) {
    try {
        const {data}=await api.get(`/projects/${id}`)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
type ProjectApiType={
    formData:ProjectFormData,
    projectId:ProjectType['_id']
}
export async function UpdateProjectbyId({formData,projectId}:ProjectApiType) {
    try {
        const {data}=await api.put<string>(`/projects/${projectId}`,formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function deleteProjectbyId(id:ProjectType['_id']) {
    try {
        const {data}=await api.delete<string>(`/projects/${id}`)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
