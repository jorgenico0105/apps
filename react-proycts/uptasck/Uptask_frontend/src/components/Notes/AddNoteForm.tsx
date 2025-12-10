import { NoteForm } from "types/"
import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createNote } from "@/api/NoteApi"
import { toast } from "react-toastify"
import { useLocation, useParams } from "react-router-dom"


export default function AddNoteForm() {
    const params=useParams()
    const projectId=params.projectId!
    const location=useLocation()
    const quearyParams= new URLSearchParams(location.search)
    const taskId=quearyParams.get('viewTask')!
    const queryClient=useQueryClient()
    const initialValues: NoteForm={
        content:''
    }
    const {register,handleSubmit,formState:{errors},reset} = useForm({
        defaultValues:initialValues
    })
    const {mutate}= useMutation({
        mutationFn:createNote,
        onSuccess:(data)=>{
            toast.success(data)
            queryClient.invalidateQueries({queryKey:['taskinf', taskId]})
            reset()
        },
        onError:(error)=>{
            toast.error(error.message)
        }
    })
    const handleAddNote=(formData:NoteForm)=>{
        const data={
            projectId,
            taskId,
            formData
        }
        mutate(data)
    }
  return (
    <form
    onSubmit={handleSubmit(handleAddNote)}
    className="space-y-3"
    noValidate
    >
        <div className="flex flex-col gap-2">
            <label htmlFor="content" className="font-bold">Create Note</label>
            <input type="text" id='content'
            placeholder="Note content"
            className="w-full p-3 border border-gray-300"
            {...register('content',{
                required:'Content is necessary'
            })}
            />{
                errors.content && (
                    <ErrorMessage>{errors.content?.message}</ErrorMessage>
                )
            }
            <input type="submit" value='Create note' className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-2 font-black cursor-pointer text-white" />
        </div>
    </form>
  )
}
