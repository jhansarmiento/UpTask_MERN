import type { Request, Response, NextFunction } from 'express'
import Project from '../models/Project.js'
import type { IProject } from '../models/Project.js'

declare global {
    namespace Express {
        interface Request {
            project: IProject
        }
    }
}

export async function checkProjectExists(req: Request, res: Response, next: NextFunction) {
    try {
        const { projectId } = req.params
        const project = await Project.findById(projectId)
                
        if(!project) {
            const error = new Error('Project not found')
            return res.status(404).json({ msg: error.message })
        }
        req.project = project
        next()
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Server error' })
    }
}