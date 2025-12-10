import{z} from 'zod'


// User login Form 

export type ProjectType=z.infer<typeof ProjectSchema>
export type ProjectFormData=Pick<ProjectType, 'projectName' | 'clientName'| 'description'>
const authSchema=z.object({
    name:z.string(),
    email:z.string().email(),
    current_password:z.string(),
    password:z.string(),
    password_confirmation:z.string(),
    token:z.string()
})
export type AuthSchemaType=z.infer<typeof authSchema>
export type UserLoginForm=Pick<AuthSchemaType,'email'|'password'>
export type UserUpdateForm=Pick<AuthSchemaType,'password'| 'current_password'| 'password_confirmation'>
export type UserCheckPassword=Pick<AuthSchemaType,'password'>
export type UserRegistrationForm=Pick<AuthSchemaType,'email'|'password'|'name'|'password_confirmation'>
export type RequestConfirmationCodeForm=Pick<AuthSchemaType,'email'>
export type ForgotPasswordForm=Pick<AuthSchemaType,'email'>
export type ConfirmToken=Pick<AuthSchemaType,'token'>
export type NewPasswordForm=Pick<AuthSchemaType,'password'|'password_confirmation'>


// Usersss
export const userSchema= authSchema.pick({
    name:true,
    email:true
}).extend({
    _id:z.string()   
})
export type UserType=z.infer<typeof userSchema>
export type UserFormType=Pick<UserType,'email' | 'name'>

// Team

export const teamMemberSchema=userSchema.pick({
    name:true,
    email:true,
    _id:true
})
export const teamMembersSchema=z.array(teamMemberSchema)
export type TeamMember=z.infer<typeof teamMemberSchema>
export type TeamMemberForm=Pick<TeamMember,'email'>
/*Notes */
const noteSchema=z.object({
    _id:z.string(),
    content:z.string(),
    createdBy:userSchema,
    task:z.string(),
    createdAt:z.string(),
})
export type NoteType=z.infer<typeof noteSchema>
export type NoteForm=Pick<NoteType,'content'>
/*Task*/
export const taskStatusSchema=z.enum(["pending" , "onhold" , "inProgress" , "inReview" , "completed"])
export type TaskStatusTye=z.infer<typeof taskStatusSchema>
export const taskSchema=z.object({
    _id:z.string(),
    name:z.string(),
    description:z.string(),
    project:z.string(),
    status:taskStatusSchema,
    completedBy:z.array(z.object({
        _id:z.string(),
        user:userSchema,
        status:taskStatusSchema
    })),
    notes:z.array(noteSchema.extend({
        createdBy:userSchema
    })),
    createdAt:z.string(),
    updatedAt:z.string()
})
export type Task=z.infer<typeof taskSchema>
export type TaskFormType=Pick<Task,'name'|'description'>
/* Projects**/
export const ProjectSchema=z.object({
    _id:z.string(),
    projectName:z.string(),
    clientName:z.string(),
    description:z.string(),
    manager:z.string(userSchema.pick({_id:true}))
})

export const DashBoardProjectSchema=z.array(
    ProjectSchema.pick({
        _id:true,
        projectName:true,
        clientName:true,
        description:true,
        manager:true
    })
)
export const editProject=ProjectSchema.pick({
    projectName:true,
    clientName:true,
    description:true,
})
export type EditProject=z.infer<typeof editProject>

