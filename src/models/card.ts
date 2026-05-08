type SafeAttributeKeys = "faction" | "type" | "hp" | "power";
type SafeAttributeMap = Map<SafeAttributeKeys, string | number>;

interface ICard {
  name: string;
  id: string;
  attributes: SafeAttributeMap;
}

export type CardImpl = ICard;

export class Card implements ICard {
  name: string;
  id: string;
  attributes: SafeAttributeMap;

  constructor(name: string, id: string, attributes: SafeAttributeMap) {
    this.name = name;
    this.id = id;
    this.attributes = attributes;
  }
}
