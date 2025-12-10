import { Navigate, useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { getProjectbyId } from "@/api/ProjectAPI"
import { PacmanLoader } from 'react-spinners'
import EditProjectForm from "@/components/projects/EditProjectForm"

export default function EditProject() {
  const params = useParams()
  const projectId = params.projectId!
  console.log(projectId)
  const { data, isLoading, isError } = useQuery({
    queryKey: ['editProject', projectId],
    queryFn: () => getProjectbyId(projectId),
    retry: false
  })
  if (isLoading) return <PacmanLoader
    color="#C084FC"
    size={50}
  />
  if (isError) return <Navigate to='/404'></Navigate>
  if (data) return (
    <>
      <EditProjectForm
        data={data}
        projectId={projectId}
      ></EditProjectForm>
    </>
  )
}
