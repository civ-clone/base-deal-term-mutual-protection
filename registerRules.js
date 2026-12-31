"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const criteria_1 = require("@civ-clone/core-deal/criteria");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const MutualProtectionTerm_1 = require("./MutualProtectionTerm");
const TermChoices_1 = require("@civ-clone/core-deal/Rules/TermChoices");
const TermValid_1 = require("@civ-clone/core-deal/Rules/TermValid");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
const protectors_1 = require("./protectors");
/** Mutual protection pacts as a term in `game`. */
const register = (game) => {
    game.classes.register(MutualProtectionTerm_1.default);
    // Not while either still has to come to the other's aid.
    const canSign = (from, to) => from !== to && !(0, protectors_1.protects)(game, from, to) && !(0, protectors_1.protects)(game, to, from);
    game.rules.register(new TermChoices_1.default('base-deal-term-mutual-protection:choices', (0, criteria_1.choosing)(MutualProtectionTerm_1.default), new Effect_1.default((from, to) => canSign(from, to) ? [new MutualProtectionTerm_1.default(from, to)] : [])), new TermValid_1.default('base-deal-term-mutual-protection:valid', (0, criteria_1.termIs)(MutualProtectionTerm_1.default), new Effect_1.default((term) => canSign(term.from(), term.to()))));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map