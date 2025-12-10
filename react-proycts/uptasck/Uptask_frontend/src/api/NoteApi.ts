import api from "@/lib/axios";
import { isAxiosError } from "axios"; 
import { NoteForm, NoteType, ProjectType, Task } from "../types";
type NoteApiType={
    formData:NoteForm
    projectId:ProjectType['_id']
    taskId:Task['_id']
    noteId:NoteType['_id']
}

export async function createNote({projectId,taskId,formData}:Pick<NoteApiType,'formData' | 'projectId' | 'taskId'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/notes`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}
export async function deleteNote({projectId,taskId,noteId}:Pick<NoteApiType,'noteId' | 'projectId' | 'taskId'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`
        const {data}=await api.delete<string>(url)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}