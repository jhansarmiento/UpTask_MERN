import { Router } from 'express'
import { body, param } from 'express-validator'
import { ProjectController } from '../controllers/ProjectController.js'
import { TaskController } from '../controllers/TaskController.js'
import { handleInputErrors } from '../middleware/validation.js'
import { checkProjectExists } from '../middleware/project.js'

const router: Router = Router()

// Project routes
router.post('/', 
    body('projectName').notEmpty().withMessage('Project name is required'),
    body('clientName').notEmpty().withMessage('Client name is required'),    
    body('projectDescription').notEmpty().withMessage('Project description is required'),
    handleInputErrors,
    ProjectController.createProject)

router.get('/', ProjectController.getAllProjects)

router.get('/:id', 
    param('id').isMongoId().withMessage('Invalid project ID'),
    handleInputErrors,
    ProjectController.getProjectById
)

router.put('/:id',
    param('id').isMongoId().withMessage('Invalid project ID'),
    body('projectName').optional().notEmpty().withMessage('Project name cannot be empty'),
    body('clientName').optional().notEmpty().withMessage('Client name cannot be empty'),    
    body('projectDescription').optional().notEmpty().withMessage('Project description cannot be empty'),
    handleInputErrors,
    ProjectController.updateProject
)

router.delete('/:id',
    param('id').isMongoId().withMessage('Invalid project ID'),
    handleInputErrors,
    ProjectController.deleteProject
)

// Task routes
router.param('projectId', checkProjectExists)

router.post('/:projectId/tasks',
    body('name').notEmpty().withMessage('Task name is required'),
    body('description').notEmpty().withMessage('Task description is required'),
    handleInputErrors,
    TaskController.createTask
)

router.get('/:projectId/tasks',
    TaskController.getTasksByProject
)

router.get('/:projectId/tasks/:taskId',
    param('taskId').isMongoId().withMessage('Invalid task ID'),
    handleInputErrors,
    TaskController.getTaskById
)

router.put('/:projectId/tasks/:taskId',
    param('taskId').isMongoId().withMessage('Invalid task ID'),
    body('name').optional().notEmpty().withMessage('Task name cannot be empty'),
    body('description').optional().notEmpty().withMessage('Task description cannot be empty'),
    handleInputErrors,
    TaskController.updateTask
)

router.delete('/:projectId/tasks/:taskId',
    param('taskId').isMongoId().withMessage('Invalid task ID'),
    handleInputErrors,
    TaskController.deleteTask
)
export default router