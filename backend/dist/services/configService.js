"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigService = void 0;
const models_1 = __importDefault(require("../models"));
class ConfigService {
    static async create(userId, data) {
        return models_1.default.config.create({
            data: {
                userId,
                title: data.title,
                description: data.description || null,
                content: data.content,
                fileType: data.fileType,
                category: data.category || null,
                tags: data.tags || [],
                public: data.public,
                version: '1.0.0',
                license: 'MIT'
            }
        });
    }
    static async findById(id) {
        return models_1.default.config.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        displayName: true,
                        avatarUrl: true
                    }
                }
            }
        });
    }
    static async findAll(filters) {
        const { search, category, fileType, userId, public: isPublic, page = 1, limit = 20 } = filters;
        const skip = (page - 1) * limit;
        const whereClause = {};
        if (search && search.trim() !== '') {
            whereClause.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } }
            ];
        }
        if (category && category.trim() !== '') {
            whereClause.category = category;
        }
        if (fileType && fileType.trim() !== '') {
            whereClause.fileType = fileType;
        }
        if (userId && userId.trim() !== '') {
            whereClause.userId = userId;
        }
        if (typeof isPublic === 'boolean') {
            whereClause.public = isPublic;
        }
        const [items, total] = await Promise.all([
            models_1.default.config.findMany({
                where: whereClause,
                include: {
                    user: {
                        select: {
                            id: true,
                            username: true,
                            displayName: true,
                            avatarUrl: true
                        }
                    }
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            models_1.default.config.count({ where: whereClause })
        ]);
        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }
    static async update(id, userId, data) {
        return models_1.default.config.update({
            where: { id, userId },
            data: {
                ...data,
                updatedAt: new Date()
            }
        });
    }
    static async delete(id, userId) {
        return models_1.default.config.delete({
            where: { id, userId }
        });
    }
    static async incrementView(id) {
        return models_1.default.config.update({
            where: { id },
            data: {
                viewsCount: {
                    increment: 1
                }
            }
        });
    }
    static async incrementDownload(id) {
        return models_1.default.config.update({
            where: { id },
            data: {
                downloadsCount: {
                    increment: 1
                }
            }
        });
    }
}
exports.ConfigService = ConfigService;
//# sourceMappingURL=configService.js.map