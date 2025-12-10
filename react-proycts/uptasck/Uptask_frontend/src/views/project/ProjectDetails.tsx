import { Navigate, useNavigate, useParams, NavLink } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { getProjectbyId } from "@/api/ProjectAPI"
import AddTaskModal from "@/components/task/AddTaskModal"
import TaskList from "@/components/task/TaskList"
import { PacmanLoader } from 'react-spinners'
import EditTaskData from '../../components/task/EditTaskData';
import TaskModalDetails from "@/components/task/TaskModalDetails"
import { useAuth } from "@/hooks/useAuth"
import { isManager } from "@/utils/polices"
import { useMemo } from "react"


export default function ProjectDetails() {
    const { data: user} = useAuth()
    const navigate = useNavigate()
    const params = useParams()
    const projectId = params.projectId!
    const { data, isLoading, isError } = useQuery({
        queryKey: ['getProject', projectId],
        queryFn: () => getProjectbyId(projectId),
        retry: false
    })
    const canEdit=useMemo(()=>
        data?.manager===user?._id
        ,[data,user])

    if (isLoading) return <PacmanLoader
        color="#C084FC"
        size={50}
    />
    if (isError) return <Navigate to='/404'></Navigate>
    
    if (data && user) return (
        <>
            <h1 className="text-5xl font-black">{data.projectName}</h1>
            <p className="text-2xl font-light text-gray-500 mt-5">{data.description}</p>
            {
                isManager(data.manager, user._id) && (
                    <nav className="my-5 flex gap-3">
                        <button
                            className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
                            type="button"
                            onClick={() => navigate('?newTask=true')}
                        >
                            Add task
                        </button>
                        <NavLink
                            className="bg-fuchsia-500 hover:bg-fuchsia-600 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
                            to={'team'}
                        >
                            Collaborators
                        </NavLink>
                    </nav>
                )
            }

            {/* Aqui mando mis task mediante el proyecyto, como estas se guardan en el proyecto, tengo acceso a sus propiedades desde el proyecto */}
            <TaskList
                canEdit={canEdit}
                tasks={data.tasks}
            ></TaskList>
            <AddTaskModal></AddTaskModal>
            <EditTaskData></EditTaskData>
            <TaskModalDetails></TaskModalDetails>
        </>
    )
}
