import { Request, Response } from 'express';
import { BaseController } from './BaseController';
import { ConfigService } from '../services/configService';
import { SecurityService } from '../services/securityService';
import { z } from 'zod';
import db from '../models';

interface CreateConfigData {
  title: string;
  description?: string;
  content: string;
  fileType: string;
  category?: string;
  tags?: string[];
  public: boolean;
}

interface UpdateConfigData {
  title?: string;
  description?: string;
  content?: string;
  category?: string;
  tags?: string[];
  public?: boolean;
}

const createConfigSchema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().max(1000).optional(),
  content: z.string().min(1).max(100000),
  fileType: z.enum(['USER.md', 'SOUL.md', 'MEMORY.md', 'AGENTS.md', 'TOOLS.md', 'openclaw.json']),
  category: z.string().max(100).optional(),
  tags: z.array(z.string()).max(10).optional(),
  public: z.boolean().optional().default(true)
});

const updateConfigSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  description: z.string().max(1000).optional(),
  content: z.string().min(1).max(100000).optional(),
  category: z.string().max(100).optional(),
  tags: z.array(z.string()).max(10).optional(),
  public: z.boolean().optional()
});

export class ConfigController extends BaseController {
  async create(req: Request, res: Response) {
    await this.handleRequest(
      req,
      res,
      async () => {
        const validatedData = createConfigSchema.parse(req.body);
        // @ts-ignore - user is added by auth middleware
        const userId = req.user.id;
        
        // Perform security scan
        const securityResult = await SecurityService.scanConfigContent(
          validatedData.content,
          validatedData.fileType
        );
        
        if (!securityResult.passed) {
          throw new Error(`Security scan failed: ${securityResult.details}`);
        }
        
        const configData: CreateConfigData = {
          title: validatedData.title,
          description: validatedData.description || '',
          content: validatedData.content,
          fileType: validatedData.fileType,
          category: validatedData.category || '',
          tags: validatedData.tags || [],
          public: validatedData.public
        };
        
        const config = await ConfigService.create(userId, configData);
        
        // Save security scan results
        await db.securityScan.create({
          data: {
            configId: config.id,
            ...securityResult
          }
        });
        
        return config;
      },
      { log: true, validate: true }
    );
  }
  
  async get(req: Request, res: Response) {
    await this.handleRequest(
      req,
      res,
      async () => {
        const id = typeof req.params.id === 'string' ? req.params.id : '';
        if (!id) {
          throw new Error('Config ID is required');
        }
        const config = await ConfigService.findById(id);
        
        if (!config) {
          res.status(404).json({
            success: false,
            message: 'Config not found'
          });
          return;
        }
        
        // Check permissions
        if (!config.public && req.user?.id !== config.userId) {
          res.status(403).json({
            success: false,
            message: 'Access denied'
          });
          return;
        }
        
        // Increment view count
        await ConfigService.incrementView(id);
        
        return config;
      },
      { log: false, validate: false }
    );
  }
  
  async list(req: Request, res: Response) {
    await this.handleRequest(
      req,
      res,
      async () => {
        const searchParam = typeof req.query.search === 'string' ? req.query.search : '';
        const categoryParam = typeof req.query.category === 'string' ? req.query.category : '';
        const fileTypeParam = typeof req.query.fileType === 'string' ? req.query.fileType : '';
        const userIdParam = typeof req.query.userId === 'string' ? req.query.userId : '';

        const filters = {
          search: searchParam || undefined,
          category: categoryParam || undefined,
          fileType: fileTypeParam || undefined,
          userId: userIdParam || undefined,
          public: req.query.public === 'true',
          page: parseInt(typeof req.query.page === 'string' ? req.query.page : '1') || 1,
          limit: Math.min(parseInt(typeof req.query.limit === 'string' ? req.query.limit : '20') || 20, 100)
        };
        
        return await ConfigService.findAll(filters);
      },
      { log: false, validate: false }
    );
  }
  
  async update(req: Request, res: Response) {
    await this.handleRequest(
      req,
      res,
      async () => {
        const id = typeof req.params.id === 'string' ? req.params.id : '';
        if (!id) {
          throw new Error('Config ID is required');
        }
        const validatedData = updateConfigSchema.parse(req.body);
        // @ts-ignore - user is added by auth middleware
        const userId = req.user.id;
        
        return await ConfigService.update(id, userId, validatedData);
      },
      { log: true, validate: true }
    );
  }
  
  async delete(req: Request, res: Response) {
    await this.handleRequest(
      req,
      res,
      async () => {
        const id = typeof req.params.id === 'string' ? req.params.id : '';
        if (!id) {
          throw new Error('Config ID is required');
        }
        // @ts-ignore - user is added by auth middleware
        const userId = req.user.id;
        
        return await ConfigService.delete(id, userId);
      },
      { log: true, validate: false }
    );
  }
}