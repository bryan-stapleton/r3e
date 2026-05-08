interface ITurn {
  playerId: string;
  phase: "init" | "draw" | "main" | "combat" | "end";
}

export type TurnImpl = ITurn;

export class Turn implements ITurn {
  playerId: string;
  phase: "init" | "draw" | "main" | "combat" | "end";

  constructor(
    playerId: string,
    phase: "init" | "draw" | "main" | "combat" | "end" = "init",
  ) {
    this.playerId = playerId;
    this.phase = phase;
  }

  changePhase(newPhase: "draw" | "main" | "combat" | "end") {
    this.phase = newPhase;
  }
}
