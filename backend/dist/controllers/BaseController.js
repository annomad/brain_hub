"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseController = void 0;
class BaseController {
    async handleRequest(req, res, handler, options = {}) {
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
        }
        catch (error) {
            this.handleError(res, error);
        }
    }
    validateRequest(req) {
        return Promise.resolve();
    }
    logRequest(req, result) {
        console.log(`Request handled: ${req.method} ${req.path}`, result);
    }
    handleError(res, error) {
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
exports.BaseController = BaseController;
//# sourceMappingURL=BaseController.js.map