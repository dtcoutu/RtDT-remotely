import { ALTERNATE_CHAMPION_VIRTUES, DEFAULT_VIRTUE_CHOICE } from "../data/alternate_virtues.js";
import { REGIONS } from "../data/regions.js";
import { Metadata } from "./Metadata.js";

export class Kingdom {
  id;
  name;
  type;
  description;
  system;
  alternateId;

  constructor(kingdom) {
    if (kingdom === null) {
      return;
    }

    Object.keys(kingdom).forEach((key) => {
      this[key] = kingdom[key];
    });
  }

  start() {
    new Metadata().add(this);
  }

  render() {
    const regionVirtueElement = document.getElementById("virtue-champion-virtue");

    const regionVirtueHTML = `
    <div id="${this.type}-${this.id}" style="height: 100%">
      <div id="champion-virtue-name" class="name">
        ${this.name}
      </div>
      <div id="champion-virtue-description">
        ${this.description}
      </div>
    </div>
    `;

    regionVirtueElement.innerHTML = regionVirtueHTML.trim();
  }

  // An empty alternateId means no choice yet; DEFAULT_VIRTUE_CHOICE means the
  // region's own virtue was chosen explicitly.
  replaceVirtue(alternateId) {
    const keptDefault = alternateId === DEFAULT_VIRTUE_CHOICE;
    const isAlternate = alternateId && !keptDefault;

    const source = isAlternate
      ? ALTERNATE_CHAMPION_VIRTUES.find((virtue) => virtue.id === alternateId)
      : REGIONS.find((region) => region.id === this.id);

    this.name = source.name;
    this.type = source.type;
    this.description = source.description;
    this.system = source.system;
    this.alternateId = isAlternate ? alternateId : undefined;
    this.keptDefault = keptDefault;
  }
}
