
import { deleteProjectTeam, getProjectTeam } from '@/api/TeamApi'
import AddMemberModal from '@/components/Team/AddMemberModal'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Navigate, NavLink, useNavigate, useParams } from 'react-router-dom'
import { Menu, Transition } from '@headlessui/react'
import { PacmanLoader } from 'react-spinners'
import { Fragment } from 'react'
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid'
import { toast } from 'react-toastify'



export default function ProjectTeam() {
    const navigate = useNavigate()
    const params = useParams()
    const porjectId = params.projectId!
    const { data, isLoading, isError } = useQuery({
        queryKey: ['projectTeam', porjectId],
        queryFn: () => getProjectTeam(porjectId),
        retry: false
    })
    const queryClient=useQueryClient()
    const { mutate} = useMutation({
        mutationFn: deleteProjectTeam,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            queryClient.invalidateQueries({queryKey:['projectTeam', porjectId]})
        }
    })
    if (isLoading) return <PacmanLoader
        color="#C084FC"
        size={50}
    />
    if (isError) return <Navigate to={'/404'}></Navigate>
    if (data) return (

        <>
            <h1 className="text-5xl font-black">Manage Team</h1>
            <p className="text-2xl font-light text-gray-500 mt-5">Manage your team for the current project</p>
            <nav className="my-5 flex gap-3">
                <button
                    className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
                    type="button"
                    onClick={() => navigate('?newMember=true')}
                >
                    Add Colaborator
                </button>
                <NavLink
                    className="bg-fuchsia-500 hover:bg-fuchsia-600 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
                    to={`/projects/${porjectId}/details`}
                >
                    Back to project
                </NavLink>
            </nav>
            <h2 className="text-5xl font-black my-10">Current members</h2>
            {data.length ? (
                <ul role="list" className="divide-y divide-gray-100 border border-gray-100 mt-10 bg-white shadow-lg">
                    {data?.map((member) => (
                        <li key={member._id} className="flex justify-between gap-x-6 px-5 py-10">
                            <div className="flex min-w-0 gap-x-4">
                                <div className="min-w-0 flex-auto space-y-2">
                                    <p className="text-2xl font-black text-gray-600">
                                        {member.name}
                                    </p>
                                    <p className="text-sm text-gray-400">
                                        {member.email}
                                    </p>
                                </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-x-6">
                                <Menu as="div" className="relative flex-none">
                                    <Menu.Button className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
                                        <span className="sr-only">opciones</span>
                                        <EllipsisVerticalIcon className="h-9 w-9" aria-hidden="true" />
                                    </Menu.Button>
                                    <Transition
                                        as={Fragment}
                                        enter="transition ease-out duration-100"
                                        enterFrom="transform opacity-0 scale-95"
                                        enterTo="transform opacity-100 scale-100"
                                        leave="transition ease-in duration-75"
                                        leaveFrom="transform opacity-100 scale-100"
                                        leaveTo="transform opacity-0 scale-95"
                                    >
                                        <Menu.Items className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
                                            <Menu.Item>
                                                <button
                                                    type='button'
                                                    className='block px-3 py-1 text-sm leading-6 text-red-500'
                                                    onClick={()=>mutate({porjectId,userId:member._id})}
                                                >
                                                    Delete from project
                                                </button>
                                            </Menu.Item>
                                        </Menu.Items>
                                    </Transition>
                                </Menu>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className='text-center py-20'>No team members</p>
            )}
            <AddMemberModal></AddMemberModal>
        </>
    )
}
