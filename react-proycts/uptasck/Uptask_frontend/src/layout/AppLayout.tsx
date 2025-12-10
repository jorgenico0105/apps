import { Navigate, Outlet } from "react-router-dom"
import {ToastContainer  } from 'react-toastify'
import Logo from "@/components/Logo"
import 'react-toastify/dist/ReactToastify.css'
import NavMenu from "@/components/NavMenu"
import { Link } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"

export default function AppLayout() {
  const {data,isError} =useAuth()

    if(isError){
      return <Navigate to='/auth/login'></Navigate>
    }  
  if (data) return (
    <>
            <header
            className="bg-gray-800 py-5"
            >
                <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row justify-between items-center">
                    <div className="w-64">
                      <Link
                      to={'/'}
                      >
                        <Logo></Logo>
                      </Link>
                    </div>
                    <NavMenu
                        name={data.name}
                    ></NavMenu>
                </div>

            </header>
            <section className="p-5 mt-10 max-w-screen-2xl mx-auto">
                 <Outlet></Outlet>
            </section>
            <footer className="py-5">
                <p className="text-center">All rights reserved. {new Date().getFullYear()}</p>
            </footer>
            <ToastContainer
            pauseOnHover={false}
            pauseOnFocusLoss={false}
            ></ToastContainer>
    </>

  )
}
