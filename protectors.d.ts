import Agreement from '@civ-clone/core-agreement/Agreement';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
/** The agreements by which `player` has to come to somebody's aid, for now. */
export declare const pactsOf: (
  game: Pick<Game, 'extension'>,
  player: Player
) => Agreement[];
/** Whether `player` has to come to `other`'s aid, for now, as `other` has to come to theirs. */
export declare const protects: (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player
) => boolean;
/** Everybody who has to come to `player`'s aid, for now. */
export declare const protectorsOf: (
  game: Pick<Game, 'extension'>,
  player: Player
) => Player[];
