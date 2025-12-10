import type { Request, Response } from 'express'
import Task from '../models/Task';

export class TasksController {
    static createTask = async (req: Request, res: Response) => {
        try {
            const task = new Task(req.body)
            task.project = req.project.id
            req.project.tasks.push(task.id)
            await Promise.allSettled([
                task.save(),
                req.project.save()
            ])
            res.send('Task created')
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
    static getTask = async (req: Request, res: Response) => {
        try {
            const tasks = await Task.find({ project: req.project.id }).populate('project')
            res.json(tasks)
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
    static getTaskById = async (req: Request, res: Response) => {
        const idTask = req.params.idTask
        try {
            const task = await (await Task.findById(idTask).populate({path:"completedBy.user",select:'id name'})).populate({path:'notes',populate:{path:'createdBy',select:'id email name'}})
            console.log(task)
            if (!task) {
                const error = new Error('Task not Found')
                return res.status(404).json({ error: error.message })
            }
            if (task.project.toString() !== req.project.id) {
                const error = new Error('Task not Found in Proyect')
                return res.status(404).json({ error: error.message })
            }
            res.json(task)
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
    static updateTaskById = async (req: Request, res: Response) => {
        const idTask = req.params.idTask
        try {
            const task = await Task.findByIdAndUpdate(idTask, req.body)

            if (!task) {
                const error = new Error('Task not Found')
                return res.status(404).json({ error: error.message })
            }
            if (task.project.toString() !== req.project.id) {
                const error = new Error('Task not Found in Proyect')
                return res.status(404).json({ error: error.message })
            }
            task.save()
            res.send('Task updated')
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
    static deleteTaskById = async (req: Request, res: Response) => {
        const { idTask } = req.params
        try {
            const task = await Task.findById(idTask)
            if (!task) {
                const error = new Error('Task not Found')
                return res.status(404).json({ error: error.message })
            }
            req.project.tasks = req.project.tasks.filter(tas => tas.toString() !== idTask)
            await Promise.allSettled([
                task.deleteOne(),
                req.project.save()
            ])
            res.send('Task deleted')
        } catch (error) {
            res.status(500).json({ error: 'Not task Found' })
        }
    }
    static updateStatusTaskById = async (req: Request, res: Response) => {
        const { idTask } = req.params
        const { status } = req.body

        try {
            const task = await Task.findById(idTask)
            if (!task) {
                const error = new Error('Task not Found')
                return res.status(404).json({ error: error.message })
            }
            const data={
                user:req.user.id,
                status
            }
           task.completedBy.push(data)
           task.status=status
            await task.save()
            res.send('Task Updated')
        } catch (error) {
            res.status(500).json({ error: 'No updated' })
        }
    }
}