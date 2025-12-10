import { Link, useNavigate } from "react-router-dom"
import ProjectForm from "./ProjectForm"
import { ProjectFormData, ProjectType } from "types"
import { useForm } from "react-hook-form"
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { UpdateProjectbyId } from "@/api/ProjectAPI"

type EditProjectTypes = {
  data: ProjectFormData,
  projectId: ProjectType['_id'],
}

export default function EditProjectForm({ data, projectId }: EditProjectTypes) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: UpdateProjectbyId,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      queryClient.invalidateQueries({ queryKey: ['editProject', projectId] })
      toast.success(data)
      navigate('/')
    }
  })
  const initialValues: ProjectFormData = {
    projectName: data.projectName,
    clientName: data.clientName,
    description: data.description,
  }
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

  const handleForm = (formData: ProjectFormData) => {
    const data = {
      formData,
      projectId
    }
    mutate(data)
  }
  return (
    <>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-black">Edit project</h1>
        <p className="text-2xl font-light text-gray-500 mt-5">Edit project info</p>
        <nav className="my-7 ">
          <Link
            className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
            to='/'
          >Back to projects
          </Link>
        </nav>
        <form
          action="POST"
          className="mt-10 bg-white shadow-lg p-10 rounded-lg"
          onSubmit={handleSubmit(handleForm)}
          noValidate
        >
          <ProjectForm
            register={register}
            errors={errors}
          ></ProjectForm>
          <input type="submit"
            value='Save Changes'
            className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 text-white uppercase font-bold cursor-pointer transition-colors"
          />
        </form>
      </div>
    </>
  )
}
