"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MutualProtectionTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/**
 * A mutual protection pact: for as long as it runs, each of the two goes to war with whoever attacks the other. Both
 *  sign it, so a deal has it from each of them or not at all.
 */
class MutualProtectionTerm extends Term_1.default {
    isTreaty() {
        return true;
    }
    runs() {
        return true;
    }
}
exports.MutualProtectionTerm = MutualProtectionTerm;
exports.default = MutualProtectionTerm;
//# sourceMappingURL=MutualProtectionTerm.js.map