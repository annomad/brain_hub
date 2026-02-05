"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityService = void 0;
class SecurityService {
    static async scanConfigContent(content, fileType) {
        const result = {
            passed: true,
            severityLevel: 'low',
            hasSensitiveInfo: false,
            sensitiveLocations: [],
            scanResults: {},
            details: ''
        };
        const sensitiveMatches = this.detectSensitiveInfo(content);
        if (sensitiveMatches.length > 0) {
            result.hasSensitiveInfo = true;
            result.sensitiveLocations = sensitiveMatches;
            result.severityLevel = this.calculateSeverity(sensitiveMatches);
            result.passed = false;
        }
        switch (fileType) {
            case 'USER.md':
                result.scanResults.userMdCheck = this.validateUserMd(content);
                break;
            case 'SOUL.md':
                result.scanResults.soulMdCheck = this.validateSoulMd(content);
                break;
            case 'MEMORY.md':
                result.scanResults.memoryMdCheck = this.validateMemoryMd(content);
                break;
            case 'AGENTS.md':
                result.scanResults.agentsMdCheck = this.validateAgentsMd(content);
                break;
            case 'TOOLS.md':
                result.scanResults.toolsMdCheck = this.validateToolsMd(content);
                break;
            case 'openclaw.json':
                result.scanResults.jsonCheck = this.validateJsonConfig(content);
                break;
        }
        const securityIssues = this.detectSecurityIssues(content);
        if (securityIssues.length > 0) {
            result.scanResults.securityIssues = securityIssues;
            if (result.severityLevel !== 'critical') {
                result.severityLevel = 'high';
            }
            result.passed = false;
        }
        return result;
    }
    static detectSensitiveInfo(content) {
        const patterns = [
            { type: 'api_key', regex: /(?:api[_-]?key|secret|token)\s*[=:]\s*['"][^'"]{10,}['"]/gi },
            { type: 'password', regex: /(?:password|pwd|pass)\s*[=:]\s*['"][^'"]+['"]/gi },
            { type: 'email', regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g },
            { type: 'ip_address', regex: /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g },
            { type: 'private_key', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
            { type: 'credit_card', regex: /\b(?:\d{4}[-\s]?){3}\d{4}\b/g },
        ];
        const matches = [];
        for (const pattern of patterns) {
            let match;
            while ((match = pattern.regex.exec(content)) !== null) {
                matches.push({
                    type: pattern.type,
                    content: match[0],
                    position: match.index,
                });
            }
        }
        return matches;
    }
    static calculateSeverity(matches) {
        const criticalTypes = ['private_key'];
        const highTypes = ['api_key', 'password'];
        const mediumTypes = ['credit_card'];
        for (const match of matches) {
            if (criticalTypes.includes(match.type))
                return 'critical';
            if (highTypes.includes(match.type))
                return 'high';
            if (mediumTypes.includes(match.type))
                return 'medium';
        }
        return 'low';
    }
    static detectSecurityIssues(content) {
        const issues = [];
        const dangerousPatterns = [
            { pattern: /eval\s*\(/g, description: 'Potential code injection via eval()' },
            { pattern: /require\(['"`]\.{2}/g, description: 'Potential directory traversal' },
            { pattern: /child_process\.exec/g, description: 'Potential command injection' },
            { pattern: /fs\.(readFileSync|writeFileSync)/g, description: 'Potential file system manipulation' },
            { pattern: /process\.env/g, description: 'Potential environment variable access' },
        ];
        for (const { pattern, description } of dangerousPatterns) {
            if (pattern.test(content)) {
                issues.push(description);
            }
        }
        return issues;
    }
    static validateUserMd(content) {
        const requiredSections = ['称呼', '时区', '默认语言', '核心任务'];
        return requiredSections.every(section => content.includes(section));
    }
    static validateSoulMd(content) {
        const requiredSections = ['身份与价值', '任务执行原则', '记忆与文件主权'];
        return requiredSections.every(section => content.includes(section));
    }
    static validateMemoryMd(content) {
        return content.length > 0;
    }
    static validateAgentsMd(content) {
        return content.includes('会话启动') || content.includes('SESSION');
    }
    static validateToolsMd(content) {
        return content.includes('TOOL') || content.includes('工具');
    }
    static validateJsonConfig(content) {
        try {
            JSON.parse(content);
            return true;
        }
        catch (e) {
            return false;
        }
    }
}
exports.SecurityService = SecurityService;
//# sourceMappingURL=securityService.js.map