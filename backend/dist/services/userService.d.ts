interface LoginCredentials {
    email: string;
    password: string;
}
interface RegisterData {
    username: string;
    email: string;
    password: string;
    displayName?: string | null;
}
interface AuthResponse {
    user: any;
    token: string;
    refreshToken: string;
}
export declare class UserService {
    static register(data: RegisterData): Promise<AuthResponse>;
    static login(credentials: LoginCredentials): Promise<AuthResponse>;
    static findById(id: string): Promise<any | null>;
}
export {};
//# sourceMappingURL=userService.d.ts.map