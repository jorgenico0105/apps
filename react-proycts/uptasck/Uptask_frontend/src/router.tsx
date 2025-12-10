import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from '@/layout/AppLayout'
import DashBoard from '@/views/DashBoard'
import CreateProject from './views/project/CreateProject'
import EditProject from './views/project/EditProject'
import ProjectDetails from './views/project/ProjectDetails'
import AuthLayout from './layout/AuthLayout'
import Login from './components/Auth/Login'
import RegisterView from './components/Auth/RegisterView'
import ConfirmAccount from './views/Auth/ConfirmAccount'
import RequestCode from './views/Auth/ResquesCode'
import ForgotPassword from './views/Auth/ForgotPassword'
import NewPassword from './views/Auth/NewPassword'
import ProjectTeam from './views/project/ProjectTeam'
import ProfileView from './views/profile/ProfileView'
import ChangePassword from './views/profile/ChangePassword'
import ProfileLayout from './layout/ProfileLayout'
import NotFoun from './views/NotFoun'


export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout></AppLayout>}>
          <Route path='/' element={<DashBoard></DashBoard>} index></Route>
          <Route path='/projects/create' element={<CreateProject></CreateProject>} index></Route>
          <Route path='/projects/:projectId/edit' element={<EditProject></EditProject>} index></Route>
          <Route path='/projects/:projectId/details' element={<ProjectDetails></ProjectDetails>} index></Route>
          <Route path='/projects/:projectId/details/team' element={<ProjectTeam></ProjectTeam>} index></Route>
          <Route element={<ProfileLayout></ProfileLayout>}>
              <Route path='/profile' element={<ProfileView></ProfileView>} index></Route>
              <Route path='/profile/update-password' element={<ChangePassword></ChangePassword>} index></Route>
          </Route>
        </Route>
        <Route element={<AuthLayout></AuthLayout>}>
          <Route path='/auth/login' element={<Login></Login>}></Route>
          <Route path='/auth/register' element={<RegisterView></RegisterView>}></Route>
          <Route path='/auth/confirm-account' element={<ConfirmAccount></ConfirmAccount>}></Route>
          <Route path='/auth/request-code' element={<RequestCode></RequestCode>}></Route>
          <Route path='/auth/forgot-password' element={<ForgotPassword></ForgotPassword>}></Route>
          <Route path='/auth/new-password' element={<NewPassword></NewPassword>}></Route>
        </Route>
        <Route element={<AuthLayout></AuthLayout>}>
          <Route path='/404' element={<NotFoun></NotFoun>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
