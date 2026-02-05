"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthController_1 = require("../controllers/AuthController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const controller = new AuthController_1.AuthController();
router.post('/register', (req, res) => controller.register(req, res));
router.post('/login', (req, res) => controller.login(req, res));
router.get('/me', auth_1.authenticate, (req, res) => controller.me(req, res));
exports.default = router;
//# sourceMappingURL=auth.js.map