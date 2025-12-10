import { useAuth } from "@/hooks/useAuth"
import { PacmanLoader } from 'react-spinners'
import ProfileForm from "@/components/Profile/ProfileForm"


export default function ProfileView() {
    const {data,isLoading}=useAuth()
    if (isLoading) return <PacmanLoader
    color="#C084FC"
    size={50}
  />
  if (data) return (
    <ProfileForm
    data={data}
    >

    </ProfileForm>
  )
}
