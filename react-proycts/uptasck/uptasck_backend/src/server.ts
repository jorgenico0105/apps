import express from "express";
import dotenv from 'dotenv'
import router from "./routes/projectRoutes";
import routerAuth from "./routes/authRoutes";
import { connectDB } from "./config/db";
import cors from 'cors'
import { corsConfig } from "./config/cors";
import morgan from "morgan";


const app=express()
app.use(cors())
dotenv.config()
connectDB()

//Conectams aplicacion

//Routes
app.use(express.json())
//leer datos de formulario
app.use(morgan('dev'))
app.use('/api/auth',routerAuth)
app.use('/api/projects',router)


export default app