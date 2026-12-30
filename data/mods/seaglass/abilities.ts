const KICKS = ["doublekick", "megakick", "jumpkick", "rollingkick", "lowkick", "highjumpkick", "triplekick", "blazekick", "tropkick", "tripleaxel", "thunderouskick", "axekick"];

export const Abilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = {
	athletic: {
		onResidualOrder: 28,
		onResidualSubOrder: 2,
		onResidual(pokemon) {
			if (pokemon.activeTurns) this.boost({spe: 1});
		},
		onBasePowerPriority: 21,
		onBasePower(basePower, attacker, defender, move) {
			let modifier = 1;
			if (KICKS.includes(move.id)) modifier *= 1.2;
			if (move.secondaries || move.hasSheerForce) modifier *= 1.3;
			if (modifier !== 1) return this.chainModify(modifier);
		},
		flags: {},
		name: "Athletic",
		rating: 4,
		num: -1,
	},
};
