"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ConfigController_1 = require("../controllers/ConfigController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const controller = new ConfigController_1.ConfigController();
router.get('/', (req, res) => controller.list(req, res));
router.post('/', auth_1.authenticate, (req, res) => controller.create(req, res));
router.get('/:id', (req, res) => controller.get(req, res));
router.put('/:id', auth_1.authenticate, (req, res) => controller.update(req, res));
router.delete('/:id', auth_1.authenticate, (req, res) => controller.delete(req, res));
exports.default = router;
//# sourceMappingURL=configs.js.map