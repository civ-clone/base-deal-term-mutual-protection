"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.protectorsOf = exports.protects = exports.pactsOf = void 0;
const Agreement_1 = require("@civ-clone/core-agreement/Agreement");
const MutualProtectionTerm_1 = require("./MutualProtectionTerm");
/** The agreements by which `player` has to come to somebody's aid, for now. */
const pactsOf = (game, player) => game
    .extension(Agreement_1.agreements)
    .getByPlayer(player)
    .filter((agreement) => agreement
    .running(player)
    .some((term) => term instanceof MutualProtectionTerm_1.default));
exports.pactsOf = pactsOf;
/** Whether `player` has to come to `other`'s aid, for now. */
const protects = (game, player, other) => (0, exports.pactsOf)(game, player).some((agreement) => agreement.players().includes(other));
exports.protects = protects;
/** Everybody who has to come to `player`'s aid, for now. */
const protectorsOf = (game, player) => [
    ...new Set(game
        .extension(Agreement_1.agreements)
        .getByPlayer(player)
        .flatMap((agreement) => agreement.players())
        .filter((other) => other !== player && (0, exports.protects)(game, other, player))),
];
exports.protectorsOf = protectorsOf;
//# sourceMappingURL=protectors.js.map