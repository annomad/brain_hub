export declare const config: {
    port: number;
    database: {
        url: string;
        poolSize: number;
    };
    jwt: {
        secret: string;
        expiresIn: string;
        refreshExpiresIn: string;
    };
    redis: {
        url: string;
    };
    security: {
        saltRounds: number;
        maxUploadSize: string;
    };
    rateLimit: {
        windowMs: number;
        max: number;
    };
    frontendUrl: string;
    backendUrl: string;
};
//# sourceMappingURL=index.d.ts.map