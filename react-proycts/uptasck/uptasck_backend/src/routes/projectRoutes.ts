import { Router } from 'express';
import { body, param, validationResult } from 'express-validator';
import { ProjectController } from '../controllers/projectControllers';
import { handleErrors } from '../middleware/Validation';
import { TasksController } from '../controllers/taskController';
import { validateProjectExist } from '../middleware/Project';
import { authenticate } from '../middleware/Auth';
import { TeamMemberComponenet } from '../controllers/teamController';
import { NoteController } from '../controllers/NoteController';

const router=Router()
router.use(authenticate)
    router.post('/',
        authenticate,
        body('projectName')
        .isString().withMessage('Not number')
        .notEmpty().withMessage('Project name is neccesary'),
        body('clientName')
        .notEmpty().withMessage('Client name is neccesary'),
        body('description')
        .notEmpty().withMessage('Description name is neccesary'),
        handleErrors,
        ProjectController.createProyect)
    router.get('/',ProjectController.getAllProjects)
    router.get('/:id',
        param('id').isMongoId().withMessage('Id no valido'),
        handleErrors,
        ProjectController.getProjectById)
    router.put('/:id',  
        param('id').isMongoId().withMessage('Id no valido'),
        body('projectName')
        .isString().withMessage('Not number')
        .notEmpty().withMessage('Project name is neccesary'),
        body('clientName')
        .notEmpty().withMessage('Client name is neccesary'),
        body('description')
        .notEmpty().withMessage('Description name is neccesary'),
        handleErrors,
        ProjectController.updateProject)
    router.delete('/:id',
        param('id').isMongoId().withMessage('Id no valido'),
        handleErrors,
        ProjectController.deleteProject)
    // Router de las Tareas
    router.param('projectID',validateProjectExist)
    router.post('/:projectID/task',
        param('projectID').isMongoId().withMessage('Id no valido'),
        body('name').notEmpty().withMessage('Task is necesary'),
        body('description').notEmpty().withMessage('Description is necesary'),
        handleErrors,
        TasksController.createTask)
    router.get('/:projectID/task',
        param('projectID').isMongoId().withMessage('Id no valido'),
        handleErrors,
        TasksController.getTask)
    router.get('/:projectID/task/:idTask',
            param('projectID').isMongoId().withMessage('Id no valido'),
            param('idTask').isMongoId().withMessage('Id no valido'),
            handleErrors,
            TasksController.getTaskById)
    router.put('/:projectID/task/:idTask',
            param('projectID').isMongoId().withMessage('Id no valido'),
            param('idTask').isMongoId().withMessage('Id no valido'),
            body('name').notEmpty().withMessage('Task is necesary'),
            body('description').notEmpty().withMessage('Description is necesary'),  
            handleErrors,
            TasksController.updateTaskById)
    router.delete('/:projectID/task/:idTask',
            param('projectID').isMongoId().withMessage('Id no valido'),
            param('idTask').isMongoId().withMessage('Id no valido'),
            handleErrors,
            TasksController.deleteTaskById)
    router.post('/:projectID/task/:idTask/status',
            param('projectID').isMongoId().withMessage('Id no valido'),
            body('status')
            .notEmpty().withMessage('Please set status'),
            handleErrors,
            TasksController.updateStatusTaskById
    )
    router.post('/:projectID/team/find', 
        body('email').isEmail().toLowerCase().withMessage('Not valid Email'),
        handleErrors,
        TeamMemberComponenet.findMember
    )
    router.post('/:projectID/team', 
        body('id').isMongoId().withMessage('Not valid ID'),
        handleErrors,
        TeamMemberComponenet.addMember
    )
    router.delete('/:projectID/team/:userId', 
        param('userId').isMongoId().withMessage('Not valid ID'),
        handleErrors,
        TeamMemberComponenet.removeMember
    )
    router.get('/:projectID/team', 
        TeamMemberComponenet.getMembers
    )
    /** Notes routes */
    router.post('/:projectID/tasks/:idTask/notes',
        body('content').notEmpty().withMessage('Not empry'),
        handleErrors,
        NoteController.createNote   
    )
    router.get('/:projectID/tasks/:idTask/notes',  
        NoteController.getNote   
    )
    router.delete('/:projectID/tasks/:idTask/notes/:noteId',  
        param('noteId').isMongoId().withMessage('Not avlid id'),
        NoteController.deleteNote
    )
export default router
