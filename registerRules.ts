import { choosing, termIs } from '@civ-clone/core-deal/criteria';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import MutualProtectionTerm from './MutualProtectionTerm';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermChoices from '@civ-clone/core-deal/Rules/TermChoices';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import { defaultGame } from '@civ-clone/core-game/defaultGame';
import { protects } from './protectors';

/** Mutual protection pacts as a term in `game`. */
export const register = (game: Game): void => {
  game.classes.register(MutualProtectionTerm);

  // Not while either still has to come to the other's aid.
  const canSign = (from: Player, to: Player): boolean =>
    from !== to && !protects(game, from, to) && !protects(game, to, from);

  game.rules.register(
    new TermChoices(
      'base-deal-term-mutual-protection:choices',
      choosing(MutualProtectionTerm),
      new Effect((from: Player, to: Player): Term[] =>
        canSign(from, to) ? [new MutualProtectionTerm(from, to)] : []
      )
    ),
    new TermValid(
      'base-deal-term-mutual-protection:valid',
      termIs(MutualProtectionTerm),
      new Effect((term: Term): boolean => canSign(term.from(), term.to()))
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
