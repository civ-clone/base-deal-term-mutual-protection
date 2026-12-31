import Term from '@civ-clone/core-deal/Term';

/**
 * A mutual protection pact: for as long as it runs, each of the two goes to war with whoever attacks the other. Both
 *  sign it, so a deal has it from each of them or not at all.
 */
export class MutualProtectionTerm extends Term {
  isTreaty(): boolean {
    return true;
  }

  runs(): boolean {
    return true;
  }
}

export default MutualProtectionTerm;
