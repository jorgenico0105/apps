
import NewPasswordToken from "@/components/Auth/NewPasswordToken"
import NewPasswordForm from "@/components/Auth/NewPassword"
import { useState } from "react"
import { ConfirmToken } from "types/"
export default function NewPassword() {
    const [token, settoken] = useState<ConfirmToken['token']>('')
    const [validToken, setvalidToken] = useState(false)

    return (
        <>
            <h1 className="text-5xl font-black text-white">Reset Password</h1>
            <p className="text-2xl font-light text-white mt-5">
                Enter the code you recibe {''}
                <span className=" text-fuchsia-500 font-bold"> by Email</span>
            </p>
            {!validToken 
            ? <NewPasswordToken 
            token={token} 
            settoken={settoken}
            setvalidToken={setvalidToken}
            ></NewPasswordToken >
            : <NewPasswordForm
            token={token} 
            ></NewPasswordForm>}
        </>
    )
}
