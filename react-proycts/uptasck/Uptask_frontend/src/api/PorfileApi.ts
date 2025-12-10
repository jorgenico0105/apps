import api from "@/lib/axios";
import { isAxiosError } from "axios"; 
import { UserFormType, UserUpdateForm } from "../types";



export async function updateProfileData(formData: UserFormType) {
    try {
        const { data } = await api.put<string>('/auth/update-data', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}

export async function updatePasswordData(formData: UserUpdateForm) {
    try {
        const { data } = await api.post<string>('/auth/update-password', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response)
            throw new Error(error.response.data.error)
    }
}



