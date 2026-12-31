import Agreement, { agreements } from '@civ-clone/core-agreement/Agreement';
import Game from '@civ-clone/core-game/Game';
import MutualProtectionTerm from './MutualProtectionTerm';
import Player from '@civ-clone/core-player/Player';

/** The agreements by which `player` has to come to somebody's aid, for now. */
export const pactsOf = (
  game: Pick<Game, 'extension'>,
  player: Player
): Agreement[] =>
  game
    .extension(agreements)
    .getByPlayer(player)
    .filter((agreement) =>
      agreement
        .running(player)
        .some((term) => term instanceof MutualProtectionTerm)
    );

/** Whether `player` has to come to `other`'s aid, for now. */
export const protects = (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player
): boolean =>
  pactsOf(game, player).some((agreement) =>
    agreement.players().includes(other)
  );

/** Everybody who has to come to `player`'s aid, for now. */
export const protectorsOf = (
  game: Pick<Game, 'extension'>,
  player: Player
): Player[] => [
  ...new Set(
    game
      .extension(agreements)
      .getByPlayer(player)
      .flatMap((agreement) => agreement.players())
      .filter((other) => other !== player && protects(game, other, player))
  ),
];
