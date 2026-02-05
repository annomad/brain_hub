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
export declare class ConfigService {
    static create(userId: string, data: CreateConfigData): Promise<any>;
    static findById(id: string): Promise<any>;
    static findAll(filters: {
        search?: string;
        category?: string;
        fileType?: string;
        userId?: string;
        public?: boolean;
        page?: number;
        limit?: number;
    }): Promise<{
        items: any;
        total: any;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    static update(id: string, userId: string, data: UpdateConfigData): Promise<any>;
    static delete(id: string, userId: string): Promise<any>;
    static incrementView(id: string): Promise<any>;
    static incrementDownload(id: string): Promise<any>;
}
export {};
//# sourceMappingURL=configService.d.ts.map