import type { Request, Response } from 'express'
import { validationResult, matchedData } from 'express-validator'
import Project from '../models/Project.js'
import Task from '../models/Task.js'

export class TaskController {

    static createTask = async (req: Request, res: Response) => {
        
        

        try {
            const task = new Task(req.body)
            task.project = req.project._id
            req.project.tasks.push(task._id)
            await task.save()
            await req.project.save()
            res.send('Task created successfully')
        } catch (error) {
            console.log(error)
        }
    }
}