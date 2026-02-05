interface SecurityScanResult {
    passed: boolean;
    severityLevel: 'low' | 'medium' | 'high' | 'critical';
    hasSensitiveInfo: boolean;
    sensitiveLocations: Array<{
        type: string;
        content: string;
        position: number;
    }>;
    scanResults: Record<string, any>;
    details: string;
}
export declare class SecurityService {
    static scanConfigContent(content: string, fileType: string): Promise<SecurityScanResult>;
    private static detectSensitiveInfo;
    private static calculateSeverity;
    private static detectSecurityIssues;
    private static validateUserMd;
    private static validateSoulMd;
    private static validateMemoryMd;
    private static validateAgentsMd;
    private static validateToolsMd;
    private static validateJsonConfig;
}
export {};
//# sourceMappingURL=securityService.d.ts.map