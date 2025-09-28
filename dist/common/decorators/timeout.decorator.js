"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Timeout = exports.TIMEOUT_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.TIMEOUT_KEY = 'timeout';
const Timeout = (milliseconds) => (0, common_1.SetMetadata)(exports.TIMEOUT_KEY, milliseconds);
exports.Timeout = Timeout;
//# sourceMappingURL=timeout.decorator.js.map