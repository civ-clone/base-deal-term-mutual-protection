import Agreement, { agreements } from '@civ-clone/core-agreement/Agreement';
import Game from '@civ-clone/core-game/Game';
import MutualProtectionTerm from './MutualProtectionTerm';
import Player from '@civ-clone/core-player/Player';

// Both are bound until the agreement ends: the turns of one of them are up before the other's.
const isPact = (agreement: Agreement): boolean =>
  agreement.running().some((term) => term instanceof MutualProtectionTerm);

/** The agreements by which `player` has to come to somebody's aid, for now. */
export const pactsOf = (
  game: Pick<Game, 'extension'>,
  player: Player
): Agreement[] => game.extension(agreements).getByPlayer(player).filter(isPact);

/** Whether `player` has to come to `other`'s aid, for now, as `other` has to come to theirs. */
export const protects = (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player
): boolean =>
  player !== other &&
  game.extension(agreements).getByPlayers(player, other).some(isPact);

/** Everybody who has to come to `player`'s aid, for now. */
export const protectorsOf = (
  game: Pick<Game, 'extension'>,
  player: Player
): Player[] => [
  ...new Set(
    pactsOf(game, player)
      .flatMap((agreement) => agreement.players())
      .filter((other) => other !== player)
  ),
];
