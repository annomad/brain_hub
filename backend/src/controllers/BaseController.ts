import { Request, Response, NextFunction } from 'express';
import { z, ZodSchema } from 'zod';

export class BaseController {
  protected async handleRequest<T>(
    req: Request,
    res: Response,
    handler: () => Promise<T>,
    options: { log?: boolean; validate?: boolean } = {}
  ): Promise<void> {
    try {
      if (options.validate) {
        await this.validateRequest(req);
      }
      
      const result = await handler();
      
      if (options.log) {
        this.logRequest(req, result);
      }
      
      res.status(200).json({
        success: true,
        data: result,
        message: 'Success',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      this.handleError(res, error);
    }
  }
  
  protected validateRequest(req: Request): Promise<void> {
    // Subclasses can override this method for request validation
    return Promise.resolve();
  }
  
  protected logRequest(req: Request, result: any): void {
    console.log(`Request handled: ${req.method} ${req.path}`, result);
  }
  
  protected handleError(res: Response, error: any): void {
    console.error('Controller error:', error);
    
    if (error.validationErrors) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.validationErrors
      });
      return;
    }
    
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}