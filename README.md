# base-deal-term-mutual-protection

`MutualProtectionTerm`: a pact by which each of two players goes to war with whoever attacks the other, while the
agreement it's on runs. Both sign it, as they do any treaty, so a deal has it from each of them or not at all.

- `protectorsOf(game, player)` says who has to come to a player's aid, `protects(game, player, other)` whether two are
  bound to each other, and `pactsOf(game, player)` gives the agreements a player is bound by. Both stay bound until the
  agreement ends, whoever's turns are up first.
- A deal has one treaty at most, so a pact can't be on the same one as peace or an alliance. What else runs on that deal
  ends with it: gold each turn that isn't paid ends the pact too.
- It's a treaty that doesn't end a war, so a rule set says whether two at war may sign one (`TermAvailable`).
- **What counts as an attack is the rule set's,** as is going to war for it: this package only says who is bound.
- Whether a game has the term is the rule set's too (`TermInRules`), as are when (`TermAvailable`) and for how long
  (`AgreementLength`).
- `core-agreement` has to be in the game, as for any term that runs.
