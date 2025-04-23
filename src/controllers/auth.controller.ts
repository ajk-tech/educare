import {Request,Response} from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import prisma from  '../config/prisma';
import { JWT_SECRET , REFRESH_SECRET ,TOKEN_EXPIRY ,REFRESH_EXPIRY } from '../config/auth';
import { signInSchema, signUpSchema } from '../validators/auth.validator';


export const generateTokens = (userId : string , role:string ,partOf:string) => {
    if (!JWT_SECRET || !REFRESH_SECRET) {
        throw new Error('JWT_SECRET or REFRESH_SECRET is not defined');
    }
    const accessToken = jwt.sign({ id: userId, role }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
    const refreshToken = jwt.sign({ id: userId, role }, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRY });
    return { accessToken, refreshToken };
}

export const signup = async (req: Request, res: Response) => {
  try {
    const {success, error} = signUpSchema.safeParse(req.body);
    if(!success){
        throw new Error(error?.message);
    }
    const { email, password, firstName, lastName, role, partOf } = req.body;
    const hashedPassword = await bcrypt.hash(password, 6);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword, firstName, lastName, role, partOf },
    });

    const { accessToken, refreshToken } = generateTokens(user.id, user.role ,user.partOf);
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });
    
    // Include partOf in the response
    res.json({ 
      id :user.id,
      accessToken, 
      refreshToken,
      partOf: user.partOf 
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export const login = async (req:Request,res:Response) => {
    try {
        const {success, error} = signInSchema.safeParse(req.body);
        if (!success) {
            throw new Error(error?.message);
        }
        const { email, password } = req.body;
        const user = await prisma.user.findUnique({
            where: { email },
        });
        if (!user) {
            throw new Error('Invalid login credentials');
        }
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            throw new Error('Invalid login credentials');
        }
        const { accessToken, refreshToken } = generateTokens(user.id, user.role ,user.partOf);
        await prisma.user.update({
            where: { id: user.id },
            data: { refreshToken },
          
        });
        res.json({ accessToken, refreshToken, partOf: user.partOf ,id:user.id ,Role : user.role });
    } catch (error :any) {
        res.status(400).json({ error: error.message });
    }
}


