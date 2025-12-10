import { Router } from 'express'
import { AuthController } from '../controllers/authController'
import { body, param } from 'express-validator'
import { handleErrors } from '../middleware/Validation'
import { authenticate } from '../middleware/Auth'

const routerAuth = Router()

routerAuth.post('/create-account',
    body('name')
        .notEmpty().withMessage('User is requered'),
    body('password')
        .notEmpty().isLength({ min: 8 }).withMessage('Password too short'),
    body('password_confirmation').custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Password not the same')
        }
        return true
    }),
    body('email')
        .isEmail().withMessage('Email not validate'),
    handleErrors,
    AuthController.createAccountAuth)
routerAuth.post('/confirme-account',
    body('token')
        .notEmpty().withMessage('Token not empty'),
    handleErrors,
    AuthController.confirmAccountAuth
)
routerAuth.post('/login',
    body('password')
        .notEmpty().withMessage('Password required'),
    body('email')
        .isEmail().withMessage('Email not validate'),
    handleErrors,
    AuthController.loginUser
)
routerAuth.post('/request-code',
    body('email')
        .isEmail().withMessage('Email not validate'),
    handleErrors,
    AuthController.requestConfirmCode
)
routerAuth.post('/forgot-password',
    body('email')
        .isEmail().withMessage('Email not validate'),
    handleErrors,
    AuthController.forgotPassword
)
routerAuth.post('/validate-token',
    body('token')
        .notEmpty().withMessage('Token not empty'),
    handleErrors,
    AuthController.validateTokenPassword
)
routerAuth.post('/update-password/:token',
    param('token').isNumeric().withMessage('Token no valido'),
    body('password')
        .notEmpty().isLength({ min: 8 }).withMessage('Password too short'),
    body('password_confirmation').custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Password not the same')
        }
        return true
    }),
    handleErrors,
    AuthController.updatePassword
)
routerAuth.get('/user', authenticate, AuthController.user)

//Profile 
routerAuth.put('/update-data',
    authenticate,
    body('name')
        .notEmpty().withMessage('User is requered'),
    body('email')
        .isEmail().withMessage('Email not validate'),
    handleErrors,
    AuthController.updateProfile)
routerAuth.post('/update-password',
    authenticate,
    body('current_password')
    .notEmpty().isLength({ min: 8 }).withMessage('Password too short'),
    body('password')
        .notEmpty().isLength({ min: 8 }).withMessage('Password too short'),
    body('password_confirmation').custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Password not the same')
        }
        return true
    }),
    handleErrors,
    AuthController.updatePasswordProfile)
    routerAuth.post('/check-password',
        authenticate,
        body('password')
        .notEmpty().isLength({ min: 8 }).withMessage('Password too short'),
        body('password'),
        AuthController.checkPassword
    )
export default routerAuth   