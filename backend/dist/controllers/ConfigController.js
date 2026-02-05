"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigController = void 0;
const BaseController_1 = require("./BaseController");
const configService_1 = require("../services/configService");
const securityService_1 = require("../services/securityService");
const zod_1 = require("zod");
const models_1 = __importDefault(require("../models"));
const createConfigSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(255),
    description: zod_1.z.string().max(1000).optional(),
    content: zod_1.z.string().min(1).max(100000),
    fileType: zod_1.z.enum(['USER.md', 'SOUL.md', 'MEMORY.md', 'AGENTS.md', 'TOOLS.md', 'openclaw.json']),
    category: zod_1.z.string().max(100).optional(),
    tags: zod_1.z.array(zod_1.z.string()).max(10).optional(),
    public: zod_1.z.boolean().optional().default(true)
});
const updateConfigSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(255).optional(),
    description: zod_1.z.string().max(1000).optional(),
    content: zod_1.z.string().min(1).max(100000).optional(),
    category: zod_1.z.string().max(100).optional(),
    tags: zod_1.z.array(zod_1.z.string()).max(10).optional(),
    public: zod_1.z.boolean().optional()
});
class ConfigController extends BaseController_1.BaseController {
    async create(req, res) {
        await this.handleRequest(req, res, async () => {
            const validatedData = createConfigSchema.parse(req.body);
            const userId = req.user.id;
            const securityResult = await securityService_1.SecurityService.scanConfigContent(validatedData.content, validatedData.fileType);
            if (!securityResult.passed) {
                throw new Error(`Security scan failed: ${securityResult.details}`);
            }
            const configData = {
                title: validatedData.title,
                description: validatedData.description || '',
                content: validatedData.content,
                fileType: validatedData.fileType,
                category: validatedData.category || '',
                tags: validatedData.tags || [],
                public: validatedData.public
            };
            const config = await configService_1.ConfigService.create(userId, configData);
            await models_1.default.securityScan.create({
                data: {
                    configId: config.id,
                    ...securityResult
                }
            });
            return config;
        }, { log: true, validate: true });
    }
    async get(req, res) {
        await this.handleRequest(req, res, async () => {
            const id = typeof req.params.id === 'string' ? req.params.id : '';
            if (!id) {
                throw new Error('Config ID is required');
            }
            const config = await configService_1.ConfigService.findById(id);
            if (!config) {
                res.status(404).json({
                    success: false,
                    message: 'Config not found'
                });
                return;
            }
            if (!config.public && req.user?.id !== config.userId) {
                res.status(403).json({
                    success: false,
                    message: 'Access denied'
                });
                return;
            }
            await configService_1.ConfigService.incrementView(id);
            return config;
        }, { log: false, validate: false });
    }
    async list(req, res) {
        await this.handleRequest(req, res, async () => {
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
            return await configService_1.ConfigService.findAll(filters);
        }, { log: false, validate: false });
    }
    async update(req, res) {
        await this.handleRequest(req, res, async () => {
            const id = typeof req.params.id === 'string' ? req.params.id : '';
            if (!id) {
                throw new Error('Config ID is required');
            }
            const validatedData = updateConfigSchema.parse(req.body);
            const userId = req.user.id;
            return await configService_1.ConfigService.update(id, userId, validatedData);
        }, { log: true, validate: true });
    }
    async delete(req, res) {
        await this.handleRequest(req, res, async () => {
            const id = typeof req.params.id === 'string' ? req.params.id : '';
            if (!id) {
                throw new Error('Config ID is required');
            }
            const userId = req.user.id;
            return await configService_1.ConfigService.delete(id, userId);
        }, { log: true, validate: false });
    }
}
exports.ConfigController = ConfigController;
//# sourceMappingURL=ConfigController.js.map