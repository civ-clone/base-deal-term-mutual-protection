"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.protectorsOf = exports.protects = exports.pactsOf = void 0;
const Agreement_1 = require("@civ-clone/core-agreement/Agreement");
const MutualProtectionTerm_1 = require("./MutualProtectionTerm");
// Both are bound until the agreement ends: the turns of one of them are up before the other's.
const isPact = (agreement) => agreement.running().some((term) => term instanceof MutualProtectionTerm_1.default);
/** The agreements by which `player` has to come to somebody's aid, for now. */
const pactsOf = (game, player) => game.extension(Agreement_1.agreements).getByPlayer(player).filter(isPact);
exports.pactsOf = pactsOf;
/** Whether `player` has to come to `other`'s aid, for now, as `other` has to come to theirs. */
const protects = (game, player, other) => player !== other &&
    game.extension(Agreement_1.agreements).getByPlayers(player, other).some(isPact);
exports.protects = protects;
/** Everybody who has to come to `player`'s aid, for now. */
const protectorsOf = (game, player) => [
    ...new Set((0, exports.pactsOf)(game, player)
        .flatMap((agreement) => agreement.players())
        .filter((other) => other !== player)),
];
exports.protectorsOf = protectorsOf;
//# sourceMappingURL=protectors.js.map