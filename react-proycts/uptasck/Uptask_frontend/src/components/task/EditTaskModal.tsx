import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { Task, TaskFormType } from 'types';
import { useForm } from 'react-hook-form';
import TaskForm from './TaskForm';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateTaskby } from '@/api/TaskApi';
import { toast } from 'react-toastify';

type EditTaskProps = {
    data: Task
}
export default function EditTaskModal({ data }: EditTaskProps) {
    const params = useParams()
    const projectId = params.projectId!
    const navigate = useNavigate()
    const taskId = data._id
    const initialValues: TaskFormType = {
        name: data.name,
        description: data.description
    }
    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: updateTaskby,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['task', taskId] })
            queryClient.invalidateQueries({ queryKey: ['taskinf'] })
            queryClient.invalidateQueries({ queryKey: ['getProject', projectId]})
            queryClient.invalidateQueries({ queryKey: ['editProject', projectId]})
            toast.success(data)
        },
        onError: (errors) => {
            toast.error(errors.message)
        }
    })
    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

    const handleEditTask = (formData: TaskFormType) => {
        const data = {
            formData,
            projectId,
            taskId
        }
        mutate(data)
        navigate(location.pathname, { replace: true })
    }
    return (
        <Transition appear show={true} as={Fragment}>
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
                                    Edit task
                                </Dialog.Title>

                                <p className="text-xl font-bold">Make changes in your task {''}
                                    <span className="text-fuchsia-600">here in this form</span>
                                </p>

                                <form
                                    className="mt-10 space-y-3"
                                    onSubmit={handleSubmit(handleEditTask)}
                                    noValidate
                                >
                                    <TaskForm
                                        register={register}
                                        errors={errors}
                                    ></TaskForm>
                                    <input
                                        type="submit"
                                        className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
                                        value='Save Changes'
                                    />
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    )
}