import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import TaskForm from './TaskForm';
import { useForm } from 'react-hook-form';
import { TaskFormType } from 'types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask } from '@/api/TaskApi';
import { toast } from 'react-toastify';


export default function AddTaskModal() {
    const params = useParams()
    const projectId = params.projectId!
    const initialValues: TaskFormType = {
        name: '',
        description: ''
    }
    const { register, handleSubmit, formState: { errors }, reset } = useForm({ defaultValues: initialValues })
    const quearyClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: createTask,
        onSuccess: (data) => {
            quearyClient.invalidateQueries({ queryKey: ['getProject', projectId] })
            quearyClient.invalidateQueries({ queryKey: ['task'] })
            toast.success(data)
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })

    const navigate = useNavigate()
    const localtion = useLocation()
    const quearyParams = new URLSearchParams(localtion.search)
    const modalTask = quearyParams.get('newTask')
    const show = modalTask ? true : false
    const handleCreate = (formData: TaskFormType) => {
        const data = {
            formData,
            projectId
        }
        mutate(data)
        reset()
        navigate(location.pathname, { replace: true })
    }

    return (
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
                                    <Dialog.Title
                                        as="h3"
                                        className="font-black text-4xl  my-5"
                                    >
                                        New Task
                                    </Dialog.Title>

                                    <p className="text-xl font-bold">Fill the form and create a new  {''}
                                        <span className="text-fuchsia-600">Task</span>
                                    </p>
                                    <form
                                        className='mt-10 space-y-3 '
                                        noValidate
                                        onSubmit={handleSubmit(handleCreate)}
                                    >
                                        <TaskForm
                                            register={register}
                                            errors={errors}
                                        ></TaskForm>
                                        <input type="submit"
                                            value='Create Task'
                                            className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 text-white uppercase font-bold cursor-pointer transition-colors"
                                        />
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}