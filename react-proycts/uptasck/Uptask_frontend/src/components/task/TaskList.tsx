import {  Task, TaskStatusTye } from "types"
import TaskCard from "./TaskCard"
import DropTask from "./DropTask"
import {DndContext,DragEndEvent} from '@dnd-kit/core'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateStatusTaskby } from "@/api/TaskApi"
import { toast } from "react-toastify"
import { useParams } from "react-router-dom"


type TasklistProp = {
    tasks: Task[]
    canEdit:boolean
}
type GroupTask = {
    [key: string]: Task[]
}
const initialStatusGroups: GroupTask = {
    pending: [],
    onhold: [],
    inProgress: [],
    inReview: [],
    completed: [],
}
export const statusTranslations:{[key:string]:string}={
    pending: 'Pending',
    onhold: 'On hold',
    inProgress: 'In progress',
    inReview: 'Review task',
    completed: 'Completed task',
}
const statusColors:{[key:string]:string}={
    pending: 'border-t-slate-500',
    onhold: 'border-t-red-500',
    inProgress: 'border-t-blue-500',
    inReview: 'border-t-amber-500',
    completed: 'border-t-emerald-500',
}
export default function TaskList({ tasks,canEdit }: TasklistProp) {
    const params = useParams()
    const projectId = params.projectId!
    
    const quearyClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: updateStatusTaskby,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            quearyClient.invalidateQueries({ queryKey: ['getProject', projectId] })
            // quearyClient.invalidateQueries({ queryKey: ['taskinf', taskId] })
        }
    })
    const groupedTasks = tasks.reduce((acc, task) => {
        let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
        currentGroup = [...currentGroup, task]
        return { ...acc, [task.status]: currentGroup };
    }, initialStatusGroups);
    const handleDragEnd=(e:DragEndEvent)=>{
        const {over,active} = e
        if(over && over.id){
            const taskId=active.id.toString()
            const status=over.id as TaskStatusTye
            mutate({projectId,taskId,status})
            quearyClient.setQueryData(['getProject', projectId],(prevData:any)=>{
                console.log(prevData)
                const updatedTask=prevData.tasks.map((task:Task)=>{
                    if(task._id === taskId ){
                        return {
                            ...task,
                            status
                        }
                    }
                    return task
                })
                return {
                    ...prevData,
                    tasks:updatedTask
                }
            })
        }
    }
    return (

        <>  
            <h2 className="text-5xl font-black my-10">Tasks</h2>
            <div className='flex gap-5 overflow-x-scroll 2xl:overflow-auto pb-32'>
                <DndContext onDragEnd={handleDragEnd}>
                {Object.entries(groupedTasks).map(([status, tasks]) => (
                    <div key={status} className='min-w-[300px] 2xl:min-w-0 2xl:w-1/5'>
                        <h3 
                        className={`capitalize text-xl font-light border border-slate-300 bg-white p-3 border-t-8 ${statusColors[status]}`}>{statusTranslations[status]}</h3>
                        <DropTask
                        status={status}
                        ></DropTask>
                        <ul className='mt-5 space-y-5'>
                            {tasks.length === 0 ? (
                                <li className="text-gray-500 text-center pt-3">No tasks</li>
                            ) : (
                                tasks.map(task => <TaskCard key={task._id} task={task} canEdit={canEdit} />)
                            )}
                        </ul>
                    </div>
                ))}
                </DndContext>
            </div>
        </>
    )
}
