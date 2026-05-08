type Metadata = { turnCount: number; [key: string]: any };
type GameState = { metadata: Metadata; [key: string]: any };

interface IGameController {
  id: string;
  state: GameState;
}

export class GameController implements IGameController {
  id: string;
  state: GameState;

  constructor(
    id: string = "__default",
    initialState: GameState = {
      metadata: { turnCount: 0 },
    },
  ) {
    this.id = id;
    this.state = initialState;
  }
}
