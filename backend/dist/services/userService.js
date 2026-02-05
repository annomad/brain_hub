"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const models_1 = __importDefault(require("../models"));
const config_1 = require("../config");
class UserService {
    static async register(data) {
        const existingUser = await models_1.default.user.findFirst({
            where: {
                OR: [{ email: data.email }, { username: data.username }]
            }
        });
        if (existingUser) {
            throw new Error('User with this email or username already exists');
        }
        const hashedPassword = await bcryptjs_1.default.hash(data.password, config_1.config.security.saltRounds);
        const user = await models_1.default.user.create({
            data: {
                username: data.username,
                email: data.email,
                passwordHash: hashedPassword,
                displayName: data.displayName || null,
            }
        });
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, config_1.config.jwt.secret, { expiresIn: config_1.config.jwt.expiresIn });
        const refreshToken = jsonwebtoken_1.default.sign({ userId: user.id }, config_1.config.jwt.secret, { expiresIn: config_1.config.jwt.refreshExpiresIn });
        return {
            user,
            token,
            refreshToken
        };
    }
    static async login(credentials) {
        const user = await models_1.default.user.findUnique({
            where: { email: credentials.email }
        });
        if (!user) {
            throw new Error('Invalid email or password');
        }
        const isValid = await bcryptjs_1.default.compare(credentials.password, user.passwordHash);
        if (!isValid) {
            throw new Error('Invalid email or password');
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, config_1.config.jwt.secret, { expiresIn: config_1.config.jwt.expiresIn });
        const refreshToken = jsonwebtoken_1.default.sign({ userId: user.id }, config_1.config.jwt.secret, { expiresIn: config_1.config.jwt.refreshExpiresIn });
        return {
            user,
            token,
            refreshToken
        };
    }
    static async findById(id) {
        return models_1.default.user.findUnique({ where: { id } });
    }
}
exports.UserService = UserService;
//# sourceMappingURL=userService.js.map