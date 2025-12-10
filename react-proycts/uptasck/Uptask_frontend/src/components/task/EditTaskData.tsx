import { useLocation, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTaskbyId } from '@/api/TaskApi';
import EditTaskModal from './EditTaskModal';
import { PacmanLoader } from 'react-spinners'

export default function EditTaskData() {
  const parameters = useParams()
  const projectId = parameters.projectId!

  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const taskId = params.get('editTask')!
  const { data, isLoading } = useQuery({
    queryKey: ['task', taskId],
    queryFn: () => getTaskbyId({ projectId, taskId }),
    enabled: !!taskId//Convierte una variable en boolean 
  })
  if (isLoading) return <PacmanLoader
    color="#C084FC"
    size={50}
  />
  if (data) return (
    <EditTaskModal
      data={data}
    ></EditTaskModal>
  )
}
