import { addUserById } from "@/api/TeamApi"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { toast } from "react-toastify"
import { TeamMember } from "types/"

type SearchResultProps={
    user:TeamMember
    resetData: () => void
}
export default function SearchResult({user,resetData}:SearchResultProps) {
    const params=useParams()
    const projectId=params.projectId!
    const queryClient=useQueryClient()
    const {mutate}=useMutation({
        mutationFn:addUserById,
        onError:(error)=>{
            toast.error(error.message)
        },
        onSuccess:(data)=>{

            toast.success(data)
            resetData()
            queryClient.invalidateQueries({queryKey:['projectTeam', projectId]})
        }
    })
    const handleClick=()=>{
        const data ={
            projectId,
            id:user._id
        }
        mutate(data)
    }
  return (
    <div>
        <p className="mt-10 text-center font-bold">Result:</p>
        <div className="flex justify-between items-center">
            <p> {user.name}</p>
            <button className="text-purple-600 hover:bg-purple-100 px-10 py-3 font-bold cursor-pointer "
            onClick={handleClick}
            >
                Add Member to team
            </button>
        </div>
    </div>
  )
}
