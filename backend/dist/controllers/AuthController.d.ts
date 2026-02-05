import { Request, Response } from 'express';
import { BaseController } from './BaseController';
export declare class AuthController extends BaseController {
    register(req: Request, res: Response): Promise<void>;
    login(req: Request, res: Response): Promise<void>;
    me(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=AuthController.d.ts.map