import { DEFAULT_LENGTH, breakOff } from '@civ-clone/core-agreement/agreeing';
import { pactsOf, protectorsOf, protects } from '../protectors';
import Criterion from '@civ-clone/core-rule/Criterion';
import Deal from '@civ-clone/core-deal/Deal';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import MutualProtectionTerm from '../MutualProtectionTerm';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import TurnStart from '@civ-clone/core-player/Rules/TurnStart';
import { agreements } from '@civ-clone/core-agreement/Agreement';
import { carryOut } from '@civ-clone/core-deal/carryOut';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { choicesOf } from '@civ-clone/core-deal/terms';
import { expect } from 'chai';
import register from '../registerRules';
import { register as registerAgreements } from '@civ-clone/core-agreement/registerRules';

const setUp = () => {
  const game = new Game(),
    [one, two, three] = [0, 1, 2].map(() => new Player(game.rules));

  registerAgreements(game);
  register(game);
  game.rules.register(new TermInRules(new Effect((): boolean => true)));

  return {
    game,
    one,
    two,
    three,
    pact: (player: Player, other: Player): Deal =>
      new Deal(
        player,
        other,
        new MutualProtectionTerm(player, other),
        new MutualProtectionTerm(other, player)
      ),
  };
};

describe('MutualProtectionTerm', (): void => {
  it('binds both to come to the other’s aid', async (): Promise<void> => {
    const { game, one, two, three, pact } = setUp();

    expect(protects(game, one, two)).equal(false);
    await carryOut(pact(one, two), game.rules);

    expect(game.extension(agreements).entries()).length(1);
    expect(protects(game, one, two)).equal(true);
    expect(protects(game, two, one)).equal(true);
    expect(protects(game, one, three)).equal(false);
    expect(protects(game, one, one)).equal(false);
    expect(pactsOf(game, three)).length(0);
  });

  it('can’t be signed by one alone', (): void => {
    const { game, one, two, pact } = setUp();

    expect(checkDeal(pact(one, two), game.rules)).equal(null);
    expect(
      checkDeal(
        new Deal(one, two, new MutualProtectionTerm(one, two)),
        game.rules
      )!.reason
    ).equal('treaty');
  });

  it('gives a player as many protectors as they have pacts', async (): Promise<void> => {
    const { game, one, two, three, pact } = setUp();

    await carryOut(pact(one, two), game.rules);
    await carryOut(pact(three, one), game.rules);

    expect(protectorsOf(game, one)).to.have.members([two, three]);
    expect(protectorsOf(game, two)).eql([one]);
  });

  it('is nothing to do with anything else that runs', async (): Promise<void> => {
    class LoanTerm extends Term {
      runs(): boolean {
        return true;
      }
    }

    const { game, one, two } = setUp();

    await carryOut(new Deal(one, two, new LoanTerm(one, two)), game.rules);

    expect(protectorsOf(game, two)).length(0);
  });

  it('runs out', async (): Promise<void> => {
    const { game, one, two, pact } = setUp();

    await carryOut(pact(one, two), game.rules);

    for (let i = 0; i < DEFAULT_LENGTH; i++) {
      // Neither's obligation ends before the other's, though one's turns do.
      [one, two].forEach((player) => {
        expect(protects(game, one, two)).equal(true);
        expect(protects(game, two, one)).equal(true);
        expect(checkDeal(pact(two, one), game.rules)!.reason).equal('invalid');
        game.rules.process(TurnStart, player);
      });
    }

    expect(protectorsOf(game, one)).length(0);
    expect(protectorsOf(game, two)).length(0);
  });

  it('ends for both as either breaks it off', async (): Promise<void> => {
    const { game, one, two, pact } = setUp();

    await carryOut(pact(one, two), game.rules);
    breakOff(game, game.extension(agreements).entries()[0], two);

    expect(protectorsOf(game, one)).length(0);
    expect(protectorsOf(game, two)).length(0);
  });

  it('can’t be signed again while it runs', async (): Promise<void> => {
    const { game, one, two, three, pact } = setUp(),
      choices = (from: Player, to: Player): number =>
        choicesOf(from, to, MutualProtectionTerm, game.rules).length;

    expect(choices(one, two)).equal(1);
    await carryOut(pact(one, two), game.rules);

    expect([choices(one, two), choices(two, one)]).eql([0, 0]);
    expect(checkDeal(pact(two, one), game.rules)!.reason).equal('invalid');
    expect(choices(one, three)).equal(1);
  });

  it('is only what is asked for as itself, and has no say in the rest', async (): Promise<void> => {
    class LoanTerm extends Term {
      runs(): boolean {
        return true;
      }
    }

    const { game, one, two, pact } = setUp(),
      loan = (): Deal => new Deal(one, two, new LoanTerm(one, two));

    expect(choicesOf(one, two, LoanTerm, game.rules)).length(0);
    game.rules.register(
      new TermValid(
        new Criterion((term: Term): boolean => term instanceof LoanTerm),
        new Effect((): boolean => true)
      )
    );
    await carryOut(pact(one, two), game.rules);
    expect(checkDeal(loan(), game.rules)).equal(null);
  });

  it('is known to a saved game', (): void => {
    expect(setUp().game.classes.get('MutualProtectionTerm')).equal(
      MutualProtectionTerm
    );
  });
});
