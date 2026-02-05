"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const BaseController_1 = require("./BaseController");
const userService_1 = require("../services/userService");
const zod_1 = require("zod");
const registerSchema = zod_1.z.object({
    username: zod_1.z.string().min(3).max(50),
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6).max(100),
    displayName: zod_1.z.string().max(100).optional().nullable()
});
const loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1)
});
class AuthController extends BaseController_1.BaseController {
    async register(req, res) {
        await this.handleRequest(req, res, async () => {
            const validatedData = registerSchema.parse(req.body);
            const registerData = {
                username: validatedData.username,
                email: validatedData.email,
                password: validatedData.password,
                displayName: validatedData.displayName || null
            };
            return await userService_1.UserService.register(registerData);
        }, { log: true, validate: true });
    }
    async login(req, res) {
        await this.handleRequest(req, res, async () => {
            const validatedData = loginSchema.parse(req.body);
            const loginData = {
                email: validatedData.email,
                password: validatedData.password
            };
            return await userService_1.UserService.login(loginData);
        }, { log: true, validate: true });
    }
    async me(req, res) {
        await this.handleRequest(req, res, async () => {
            return req.user;
        }, { log: false, validate: false });
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=AuthController.js.map