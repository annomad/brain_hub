import { Request, Response } from 'express';
import { BaseController } from './BaseController';
import { UserService } from '../services/userService';
import { z } from 'zod';

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  displayName?: string | null;
}

const registerSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  displayName: z.string().max(100).optional().nullable()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export class AuthController extends BaseController {
  async register(req: Request, res: Response) {
    await this.handleRequest(
      req,
      res,
      async () => {
        const validatedData = registerSchema.parse(req.body);
        const registerData: RegisterData = {
          username: validatedData.username,
          email: validatedData.email,
          password: validatedData.password,
          displayName: validatedData.displayName || null
        };
        return await UserService.register(registerData);
      },
      { log: true, validate: true }
    );
  }
  
  async login(req: Request, res: Response) {
    await this.handleRequest(
      req,
      res,
      async () => {
        const validatedData = loginSchema.parse(req.body);
        const loginData: LoginCredentials = {
          email: validatedData.email,
          password: validatedData.password
        };
        return await UserService.login(loginData);
      },
      { log: true, validate: true }
    );
  }
  
  async me(req: Request, res: Response) {
    await this.handleRequest(
      req,
      res,
      async () => {
        // @ts-ignore - user is added by auth middleware
        return req.user;
      },
      { log: false, validate: false }
    );
  }
}