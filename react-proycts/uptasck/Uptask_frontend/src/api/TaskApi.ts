import api from "@/lib/axios";
import { isAxiosError } from "axios";
import { ProjectType, Task, TaskFormType } from "../types";

type TaskApi = {
    formData: TaskFormType
    projectId: ProjectType['_id']
    taskId: Task['_id']
    status:Task['status']
}

export async function createTask({ formData, projectId }: Pick<TaskApi, 'formData' | 'projectId'>) {
    try {
        const url = `/projects/${projectId}/task`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function getTaskbyId({ projectId, taskId }: Pick<TaskApi, 'projectId' | 'taskId'>) {
    try {
        const url = `/projects/${projectId}/task/${taskId}`
        const { data } = await api.get<Task>(url)
        console.log(data)
        return  data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function updateTaskby({ formData,projectId, taskId }: Pick<TaskApi,'formData'| 'projectId' | 'taskId'>) {
    try {
        const url = `/projects/${projectId}/task/${taskId}`
        const { data } = await api.put<string>(url,formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function deleteTaskby({ projectId, taskId }: Pick<TaskApi, 'projectId' | 'taskId'>) {
    try {
        const url = `/projects/${projectId}/task/${taskId}`
        const { data } = await api.delete<string>(url)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}
export async function updateStatusTaskby({ projectId, taskId,status }: Pick<TaskApi, 'projectId' | 'taskId' | 'status'>) {
    try {
        const url = `/projects/${projectId}/task/${taskId}/status`
        const { data } = await api.post<string>(url,{status})
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

