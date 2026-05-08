type PreferenceKeys =
  | "theme"
  | "volume"
  | "prefersReducedMotion"
  | "controlScheme";
type PreferenceMap = Map<PreferenceKeys, string | number | Map<string, any>>;

interface IPlayer {
  id: string;
  name: string;
  preferences?: PreferenceMap;
}

export type PlayerImpl = Player;

const DEFAULT_PREFERENCES: PreferenceMap = new Map<PreferenceKeys, any>([
  ["theme", "dark"],
  ["volume", 50],
  ["prefersReducedMotion", false],
  ["controlScheme", "wasd"],
]);

export class Player implements IPlayer {
  id: string;
  name: string;
  preferences?: PreferenceMap | undefined;

  constructor(
    id: string = "__default",
    name: string = "__player",
    preferences: PreferenceMap = DEFAULT_PREFERENCES,
  ) {
    this.id = id;
    this.name = name;
    this.preferences = preferences;
  }
}
