import type { Response, Request } from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User';
import Token from '../models/Token';
import { generateToken } from '../utils/token';
import { AuthEamil } from '../mails/AuthEmail';
import { generateJWT } from '../utils/jwt';

export class AuthController {
    static createAccountAuth = async (req: Request, res: Response) => {
        try {
            //Extraigo valores que necesito del body
            const { password, email } = req.body;
            //User Exist
            const userExist = await User.findOne({ email })
            if (userExist) {
                const error = new Error('User already register!!!')
                return res.status(409).json({ error: error.message })
            }
            const user = new User(req.body);
            // Hashear la contraseña
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
            //Generar Token
            const token = new Token()
            token.token = generateToken()
            token.user = user.id
            //Enviar Email
            AuthEamil.sendConfirmationEmil({
                email: user.email,
                name: user.name,
                token: token.token
            })
            await Promise.allSettled([user.save(), token.save()])
            res.send('Check your Email for confirmation link!');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    static confirmAccountAuth = async (req: Request, res: Response) => {
        try {
            //Extraigo valores que necesito del body
            const { token } = req.body
            const tokenExist = await Token.findOne({ token })
            if (!tokenExist) {
                const error = new Error('Token dont exist!')
                return res.status(404).json({ error: error.message })
            }
            const user = await User.findById(tokenExist.user)//token exist tiene el id del ususario
            user.confirmed = true
            await Promise.allSettled([
                user.save(),
                tokenExist.deleteOne()
            ])
            res.send('Account Confirmed!');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
    static loginUser = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body
            const user = await User.findOne({ email })
            if (!user) {
                const error = new Error('User dont exist!')
                return res.status(404).json({ error: error.message })
            }
            if (!user.confirmed) {
                const token = new Token()
                token.user = user.id
                token.token = generateToken()
                await token.save()

                AuthEamil.sendConfirmationEmil({
                    email: user.email,
                    name: user.name,
                    token: token.token
                })
                const error = new Error('User is not confirmed! We send an Email whit the code')
                return res.status(401).json({ error: error.message })
            }
            //Revisar password
            const isPasswordCorrect = await bcrypt.compare(password, user.password)
            if (!isPasswordCorrect) {
                const error = new Error('User or password not correct')
                return res.status(401).json({ error: error.message })
            }
            const token = generateJWT({ id: user.id })
            res.send(token)
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
    static requestConfirmCode = async (req: Request, res: Response) => {
        try {
            //Extraigo valores que necesito del body
            const { email } = req.body;
            //User Exist
            const user = await User.findOne({ email })
            if (!user) {
                const error = new Error('User not register!!')
                return res.status(409).json({ error: error.message })
            }
            if (user.confirmed) {
                const error = new Error('User is already confirmed')
                return res.status(403).json({ error: error.message })
            }
            //Generar Token
            const token = new Token()
            token.token = generateToken()
            token.user = user.id

            //Enviar Email
            AuthEamil.sendConfirmationEmil({
                email: user.email,
                name: user.name,
                token: token.token
            })
            await Promise.allSettled([user.save(), token.save()])
            res.send('Check your Email for new Token!');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
    static forgotPassword = async (req: Request, res: Response) => {
        try {
            //Extraigo valores que necesito del body
            const { email } = req.body;
            //User Exist
            const user = await User.findOne({ email })
            if (!user) {
                const error = new Error('User not register!!')
                return res.status(409).json({ error: error.message })
            }
            //Generar Token
            const token = new Token()
            token.token = generateToken()
            token.user = user.id
            await token.save()
            //Enviar Email
            AuthEamil.sendPasswordResetToken({
                email: user.email,
                name: user.name,
                token: token.token
            })

            res.send('Check your Email for new Token!');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    static validateTokenPassword = async (req: Request, res: Response) => {
        try {
            //Extraigo valores que necesito del body
            const { token } = req.body
            const tokenExist = await Token.findOne({ token })
            if (!tokenExist) {
                const error = new Error('Token dont exist!')
                return res.status(404).json({ error: error.message })
            }
            res.send('Correct Token, set your new password!');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
    static updatePassword = async (req: Request, res: Response) => {
        try {
            //Extraigo valores que necesito del body
            const { token } = req.params
            const { password } = req.body
            const tokenExist = await Token.findOne({ token })
            if (!tokenExist) {
                const error = new Error('Token dont exist!')
                return res.status(404).json({ error: error.message })
            }
            const user = await User.findById(tokenExist.user)
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
            await Promise.allSettled([
                user.save(),
                tokenExist.deleteOne()
            ])
            res.send('Password Updated!');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
    static user = async (req: Request, res: Response) => {
        return res.json(req.user)
    };
    static updateProfile = async (req: Request, res: Response) => {
        const { name, email } = req.body
        const userExist = await User.findOne({ email })
        if (userExist && userExist.id.toString()!==req.user.id.toString()) {
            const error = new Error('An account has this email')
            return res.status(505).json({ error: error.message })
        }
        req.user.name = name
        req.user.email = email
        try {
            req.user.save()
            res.send('Profile updated ')
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    };
    static updatePasswordProfile = async (req: Request, res: Response) => {
        const {current_password,password}=req.body
        const user = await User.findById(req.user.id)
        const isPasswordCorrect = await bcrypt.compare(current_password, user.password)
        if(!isPasswordCorrect){
            const error = new Error('Wrong password')
            return res.status(505).json({ error: error.message })
        }
        try {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
            await user.save()
            res.send('The password was updated')
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    };
    static checkPassword = async (req: Request, res: Response) => {
        const {password}=req.body
        const user = await User.findById(req.user.id)
        const isPasswordCorrect = await bcrypt.compare(password, user.password)
        if(!isPasswordCorrect){
            const error = new Error('Wrong password')
            return res.status(505).json({ error: error.message })
        }
        try {
            res.send('Correct Password')
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    };
}


