import { Link, useNavigate } from "react-router-dom";
import { PinInput, PinInputField} from '@chakra-ui/pin-input'
import { useState } from "react";
import { ConfirmToken } from "types/";
import { useMutation } from "@tanstack/react-query";
import { confirmUser } from "@/api/AuthApi";
import { toast } from "react-toastify";

export default function ConfirmAccount() {
    const navigate=useNavigate()
    const [token, settoken] = useState<ConfirmToken['token']>('')
    const {mutate}=useMutation({
        mutationFn:confirmUser,
        onSuccess:(data)=>{ 
            toast.success(data)
            navigate('/auth/login')
        },
        onError:(error)=>{
            toast.error(error.message)
        }
    })
    const handleChange=(token:ConfirmToken['token'])=>{
        settoken(token)
    }
  
    const handleComplete=(token:ConfirmToken['token'])=>{
        
        mutate({token})
    }
    return (
        <>
            <h1 className="text-5xl font-black text-white">Confirm your account</h1>
            <p className="text-2xl font-light text-white mt-5">
                Enter the code you recibe {''}
                <span className=" text-fuchsia-500 font-bold"> by Email</span>
            </p>
            <form
                className="space-y-8 p-10 bg-white mt-10 rounded-md"
            >
                <label
                    className="font-normal text-2xl text-center block"
                >6 digit code</label>
                <div className="flex justify-center gap-3">
                    <PinInput value={token} onChange={handleChange} onComplete={handleComplete}>
                        <PinInputField className="w-10 h-10 p-3 rounded-lg border-gray-300 border placeholder-white"></PinInputField>
                        <PinInputField className="w-10 h-10 p-3 rounded-lg border-gray-300 border placeholder-white"></PinInputField>
                        <PinInputField className="w-10 h-10 p-3 rounded-lg border-gray-300 border placeholder-white"></PinInputField>
                        <PinInputField className="w-10 h-10 p-3 rounded-lg border-gray-300 border placeholder-white"></PinInputField>
                        <PinInputField className="w-10 h-10 p-3 rounded-lg border-gray-300 border placeholder-white"></PinInputField>
                        <PinInputField className="w-10 h-10 p-3 rounded-lg border-gray-300 border placeholder-white"></PinInputField>
                    </PinInput>
                </div>

            </form>

            <nav className="mt-10 flex flex-col space-y-4">
                <Link
                    to='/auth/request-code'
                    className="text-center text-gray-300 font-normal"
                >
                    Request a new code
                </Link>
            </nav>

        </>
    )
}