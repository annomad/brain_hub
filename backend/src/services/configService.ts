import db from '../models';
import { Prisma } from '@prisma/client';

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

export class ConfigService {
  static async create(userId: string, data: CreateConfigData) {
    return db.config.create({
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
  
  static async findById(id: string) {
    return db.config.findUnique({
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
  
  static async findAll(filters: {
    search?: string;
    category?: string;
    fileType?: string;
    userId?: string;
    public?: boolean;
    page?: number;
    limit?: number;
  }) {
    const {
      search,
      category,
      fileType,
      userId,
      public: isPublic,
      page = 1,
      limit = 20
    } = filters;
    
    const skip = (page - 1) * limit;
    
    const whereClause: any = {};
    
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
      db.config.findMany({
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
      db.config.count({ where: whereClause })
    ]);
    
    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }
  
  static async update(id: string, userId: string, data: UpdateConfigData) {
    return db.config.update({
      where: { id, userId },
      data: {
        ...data,
        updatedAt: new Date()
      }
    });
  }
  
  static async delete(id: string, userId: string) {
    return db.config.delete({
      where: { id, userId }
    });
  }
  
  static async incrementView(id: string) {
    return db.config.update({
      where: { id },
      data: {
        viewsCount: {
          increment: 1
        }
      }
    });
  }
  
  static async incrementDownload(id: string) {
    return db.config.update({
      where: { id },
      data: {
        downloadsCount: {
          increment: 1
        }
      }
    });
  }
}