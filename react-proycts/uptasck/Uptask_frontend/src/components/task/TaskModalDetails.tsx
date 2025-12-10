import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getTaskbyId, updateStatusTaskby } from '@/api/TaskApi';
import { toast } from 'react-toastify';
import { PacmanLoader } from 'react-spinners'
import { formatDate } from '@/utils/tils';
import { statusTranslations } from './TaskList';
import { TaskStatusTye } from 'types';
import NotesPanel from '../Notes/NotesPanel';


export default function TaskModalDetails() {
    const params = useParams()
    const projectId = params.projectId!
    const navigate = useNavigate()
    const location = useLocation()
    const quearyParams = new URLSearchParams(location.search)
    const taskId = quearyParams.get('viewTask')!
    const show = taskId ? true : false

    const { data, isError, error, isLoading } = useQuery({
        queryKey: ['taskinf', taskId],
        queryFn: () => getTaskbyId({ projectId, taskId }),
        enabled: !!taskId,

    })
    const quearyClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: updateStatusTaskby,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            quearyClient.invalidateQueries({ queryKey: ['getProject', projectId] })
            quearyClient.invalidateQueries({ queryKey: ['taskinf', taskId] })
        }
    })
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const status = e.target.value as TaskStatusTye
        const data = {
            projectId,
            taskId,
            status
        }
        mutate(data)
    }
    if (isLoading) return <PacmanLoader
        color="#C084FC"
        size={50}
    />
    if (isError) {
        toast.error(error.message)

    }
    if (data) return (
        <>
            <Transition appear show={show} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={() => navigate(location.pathname, { replace: true })}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/60" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-16">
                                    <p className='text-sm text-slate-400'>Added on: {formatDate(data.createdAt)} </p>
                                    <p className='text-sm text-slate-400'>Last Updated: {formatDate(data.updatedAt)} </p>
                                    <Dialog.Title
                                        as="h3"
                                        className="font-black text-4xl text-slate-600 my-5"
                                    >{data.name}
                                    </Dialog.Title>
                                    <p className='text-lg text-slate-500 mb-2'>Description: {data.description}</p>
                                    <p className='text-lg text-slate-500 mb-2'>Change History</p>

                                    {data.completedBy.map((activitylog) => (
                                          <li key={activitylog._id} className='mb-2'>
                                          <span className='font-bold text-slate-600'>{ statusTranslations [activitylog.status]} </span>by: {' '} 
                                          {activitylog.user.name}
                                      </li>
                                       ))}
                                    <div className='my-5 space-y-3'>
                                        <label className='font-bold'>Current Status:</label>
                                        <select className='w-full p-3 bg-white border border-gray-300'
                                            defaultValue={data.status}
                                            onChange={handleChange}
                                        >
                                            {Object.entries(statusTranslations).map(([key, value]) => (
                                                <option key={key} value={key}>{value}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <NotesPanel
                                    notes={data.notes}
                                    ></NotesPanel>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}