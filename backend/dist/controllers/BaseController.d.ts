import { Request, Response } from 'express';
export declare class BaseController {
    protected handleRequest<T>(req: Request, res: Response, handler: () => Promise<T>, options?: {
        log?: boolean;
        validate?: boolean;
    }): Promise<void>;
    protected validateRequest(req: Request): Promise<void>;
    protected logRequest(req: Request, result: any): void;
    protected handleError(res: Response, error: any): void;
}
//# sourceMappingURL=BaseController.d.ts.map