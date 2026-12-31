# base-deal-term-mutual-protection

`MutualProtectionTerm`: a pact by which each of two players goes to war with whoever attacks the other, while the
agreement it's on runs. Both sign it, as they do any treaty, so a deal has it from each of them or not at all.

- `protectorsOf(game, player)` says who has to come to a player's aid, `protects(game, player, other)` whether one has to
  come to another's, and `pactsOf(game, player)` which agreements bind a player to.
- **What counts as an attack is the rule set's,** as is going to war for it: this package only says who is bound.
- Whether a game has the term is the rule set's too (`TermInRules`), as are when (`TermAvailable`) and for how long
  (`AgreementLength`).
