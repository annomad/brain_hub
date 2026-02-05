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

interface SensitiveInfo {
  type: string;
  content: string;
  position: number;
}

export class SecurityService {
  static async scanConfigContent(content: string, fileType: string): Promise<SecurityScanResult> {
    const result: SecurityScanResult = {
      passed: true,
      severityLevel: 'low',
      hasSensitiveInfo: false,
      sensitiveLocations: [],
      scanResults: {},
      details: ''
    };
    
    // Detect sensitive information
    const sensitiveMatches = this.detectSensitiveInfo(content);
    if (sensitiveMatches.length > 0) {
      result.hasSensitiveInfo = true;
      result.sensitiveLocations = sensitiveMatches;
      result.severityLevel = this.calculateSeverity(sensitiveMatches);
      result.passed = false;
    }
    
    // Perform specific security checks based on file type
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
    
    // Detect potential security issues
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
  
  private static detectSensitiveInfo(content: string): SensitiveInfo[] {
    const patterns = [
      { type: 'api_key', regex: /(?:api[_-]?key|secret|token)\s*[=:]\s*['"][^'"]{10,}['"]/gi },
      { type: 'password', regex: /(?:password|pwd|pass)\s*[=:]\s*['"][^'"]+['"]/gi },
      { type: 'email', regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g },
      { type: 'ip_address', regex: /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g },
      { type: 'private_key', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
      { type: 'credit_card', regex: /\b(?:\d{4}[-\s]?){3}\d{4}\b/g },
    ];
    
    const matches: SensitiveInfo[] = [];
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
  
  private static calculateSeverity(matches: SensitiveInfo[]): 'low' | 'medium' | 'high' | 'critical' {
    const criticalTypes = ['private_key'];
    const highTypes = ['api_key', 'password'];
    const mediumTypes = ['credit_card'];
    
    for (const match of matches) {
      if (criticalTypes.includes(match.type)) return 'critical';
      if (highTypes.includes(match.type)) return 'high';
      if (mediumTypes.includes(match.type)) return 'medium';
    }
    
    return 'low';
  }
  
  private static detectSecurityIssues(content: string): string[] {
    const issues: string[] = [];
    
    // Detect potentially dangerous patterns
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
  
  private static validateUserMd(content: string): boolean {
    // Validate USER.md specific format
    const requiredSections = ['称呼', '时区', '默认语言', '核心任务'];
    return requiredSections.every(section => content.includes(section));
  }
  
  private static validateSoulMd(content: string): boolean {
    // Validate SOUL.md specific format
    const requiredSections = ['身份与价值', '任务执行原则', '记忆与文件主权'];
    return requiredSections.every(section => content.includes(section));
  }
  
  private static validateMemoryMd(content: string): boolean {
    // Validate MEMORY.md specific format
    return content.length > 0; // Must have content
  }
  
  private static validateAgentsMd(content: string): boolean {
    // Validate AGENTS.md specific format
    return content.includes('会话启动') || content.includes('SESSION');
  }
  
  private static validateToolsMd(content: string): boolean {
    // Validate TOOLS.md specific format
    return content.includes('TOOL') || content.includes('工具');
  }
  
  private static validateJsonConfig(content: string): boolean {
    try {
      JSON.parse(content);
      return true;
    } catch (e) {
      return false;
    }
  }
}