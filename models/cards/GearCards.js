import { BASE_GEAR_IDS, GEAR } from "../../data/gear.js";
import { Metadata } from "../Metadata.js";
import { CardArray } from "./CardArray.js";

export class GearCards extends CardArray {
  get allowMultiple() {
    return false;
  }

  // Only the gear in this game. Games started before gear could be chosen
  // have nothing stored, and only ever had the base game's gear.
  get cards() {
    const stored = new Metadata().availableGear;
    const availableGear = stored.length > 0 ? stored : BASE_GEAR_IDS;

    return GEAR.filter((gear) => availableGear.includes(gear.id));
  }

  get type() {
    return 'gear';
  }

  cardHeader(_card) { return ''; }

  cardBody(card) {
    return `
    <span>${card.description}</span>
    `;
  }
}
