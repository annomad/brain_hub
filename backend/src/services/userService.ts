import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../models';
import { config } from '../config';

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

interface AuthResponse {
  user: any; // Using any temporarily since Prisma types are causing issues
  token: string;
  refreshToken: string;
}

export class UserService {
  static async register(data: RegisterData): Promise<AuthResponse> {
    // Check if user already exists
    const existingUser = await db.user.findFirst({
      where: {
        OR: [{ email: data.email }, { username: data.username }]
      }
    });
    
    if (existingUser) {
      throw new Error('User with this email or username already exists');
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, config.security.saltRounds);
    
    // Create user
    const user = await db.user.create({
      data: {
        username: data.username,
        email: data.email,
        passwordHash: hashedPassword,
        displayName: data.displayName || null,
      }
    });
    
    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id },
      config.jwt.secret as string,
      { expiresIn: config.jwt.expiresIn as string }
    );
    
    const refreshToken = jwt.sign(
      { userId: user.id },
      config.jwt.secret as string,
      { expiresIn: config.jwt.refreshExpiresIn as string }
    );
    
    return {
      user,
      token,
      refreshToken
    };
  }
  
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Find user
    const user = await db.user.findUnique({
      where: { email: credentials.email }
    });
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    // Verify password
    const isValid = await bcrypt.compare(credentials.password, user.passwordHash);
    
    if (!isValid) {
      throw new Error('Invalid email or password');
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id },
      config.jwt.secret as string,
      { expiresIn: config.jwt.expiresIn as string }
    );
    
    const refreshToken = jwt.sign(
      { userId: user.id },
      config.jwt.secret as string,
      { expiresIn: config.jwt.refreshExpiresIn as string }
    );
    
    return {
      user,
      token,
      refreshToken
    };
  }
  
  static async findById(id: string): Promise<any | null> {
    return db.user.findUnique({ where: { id } });
  }
}