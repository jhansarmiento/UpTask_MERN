import type { Request, Response } from 'express'
import Task from '../models/Task.js'

export class TaskController {

    static createTask = async (req: Request, res: Response) => {
        try {
            const task = new Task(req.body)
            task.project = req.project._id
            req.project.tasks.push(task._id)
            await Promise.allSettled([task.save(), req.project.save()])
            res.send('Task created successfully')
        } catch (error) {
            console.log(error)
        }
    }

    static getTasksByProject = async (req: Request, res: Response) => {
        try {
            const tasks = await Task.find({ project: req.project._id}).populate('project')
            res.json(tasks)
        } catch (error) {
            res.status(500).send('Error fetching tasks')
        }
    }
}