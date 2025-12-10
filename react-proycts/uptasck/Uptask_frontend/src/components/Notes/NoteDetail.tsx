import { useAuth } from "@/hooks/useAuth"
import { formatDate } from "@/utils/tils"
import { NoteType } from "types/"
import {PacmanLoader} from 'react-spinners'
import { useMemo } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteNote } from "@/api/NoteApi"
import { toast } from "react-toastify"
import { useLocation, useParams } from "react-router-dom"


type noteDeatilProps = {
    note: NoteType
}

export default function NoteDetail({ note }: noteDeatilProps) {

    const { data, isLoading } = useAuth()
    const params=useParams()
    const projectId=params.projectId!
    const location=useLocation()
    const quearyParams= new URLSearchParams(location.search)
    const taskId=quearyParams.get('viewTask')!
    const queryClient=useQueryClient()
    const {mutate} =useMutation({
        mutationFn:deleteNote,
        onError:(error)=>toast.error(error.message),
        onSuccess:(data)=>{
            toast.success(data)
            queryClient.invalidateQueries({queryKey:['taskinf', taskId]})
        }
    })
    if (isLoading) return <PacmanLoader
        color="#C084FC"
        size={50}
    />
    const canDelete=useMemo(()=>data?._id === note.createdBy._id,[data])
    return (
        <div className="p-3 flex justify-between items-center">
            <div>
                <p>{note.content}  by: <span className="font-bold"> {note.createdBy.name}</span></p>
                <p className="text-xs text-slate-500">{formatDate(note.createdAt)}</p>
            </div>
            { canDelete ?<button
            onClick={()=>mutate({projectId,taskId,noteId:note._id})}
            className="bg-red-400 font-bold cursor-pointer p-2 text-white text-xs hover:bg-red-500 transition-colors rounded-md" type="button">Delete Note</button> : ''}
            
        </div>

    )
}
