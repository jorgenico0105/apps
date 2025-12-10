import mongoose from 'mongoose'
import colors from 'colors'
import {exit} from 'node:process'


export const connectDB=async()=>{
    try {
        const connection= await mongoose.connect(process.env.DATA_BASE_URL)
        const url=`${connection.connection.host}:${connection.connection.port}`
        console.log(colors.bgCyan.bold(`MongoDB connected in : ${url}`))
    } catch (error) {
        console.log(colors.bgRed.bold('Error connecting MongoDB'))
        console.log
        exit(1)
    }
}