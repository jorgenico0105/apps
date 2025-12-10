import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import { UserFormType, UserType } from "types/"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProfileData } from "@/api/PorfileApi"
import { toast } from "react-toastify"
type prodileProps={
    data:UserType
}

export default function ProfileForm({ data }: prodileProps) {
    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: data })
    const quearyClient=useQueryClient()
    const {mutate} = useMutation({
        mutationFn:updateProfileData,
        onError:(error)=>{
            toast.error(error.message)
        },
        onSuccess:(data)=>{
            toast.success(data)
            quearyClient.invalidateQueries({ queryKey:['user']})
        }
    })
    const handleEditProfile = (formData:UserFormType) => mutate(formData)

    return (
        <>
            <div className="mx-auto max-w-3xl g">
                <h1 className="text-5xl font-black ">My profile</h1>
                <p className="text-2xl font-light text-gray-500 mt-5">Put your info here!</p>

                <form
                    onSubmit={handleSubmit(handleEditProfile)}
                    className=" mt-14 space-y-5  bg-white shadow-lg p-10 rounded-l"
                    noValidate
                >
                    <div className="mb-5 space-y-3">
                        <label
                            className="text-sm uppercase font-bold"
                            htmlFor="name"
                        >Name</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Tu Nombre"
                            className="w-full p-3  border border-gray-200"
                            {...register("name", {
                                required: "Please fill the field",
                            })}
                        />
                        {errors.name && (
                            <ErrorMessage>{errors.name.message}</ErrorMessage>
                        )}
                    </div>

                    <div className="mb-5 space-y-3">
                        <label
                            className="text-sm uppercase font-bold"
                            htmlFor="password"
                        >E-mail</label>
                        <input
                            id="text"
                            type="email"
                            placeholder="Your Email"
                            className="w-full p-3  border border-gray-200"
                            {...register("email", {
                                required: "Please fill the field",
                                pattern: {
                                    value: /\S+@\S+\.\S+/,
                                    message: "E-mail not valid",
                                },
                            })}
                        />
                        {errors.email && (
                            <ErrorMessage>{errors.email.message}</ErrorMessage>
                        )}
                    </div>
                    <input
                        type="submit"
                        value='Save Changes'
                        className="bg-fuchsia-600 w-full p-3 text-white uppercase font-bold hover:bg-fuchsia-700 cursor-pointer transition-colors"
                    />
                </form>
            </div>
        </>
    )
}