import { REGIONS } from "../data/regions.js";
import { HEROES } from "../data/heroes.js";
import { ALTERNATE_LOCKED_VIRTUES } from "../data/alternate_virtues.js";
import { Kingdom } from "./Kingdom.js";
import { Storable } from "./Storable.js";
import { Virtue } from "./Virtue.js";

export class Hero extends Storable {
  static MANAGED_ELEMENT_IDS = ["hero-name", "actions", "virtues"];

  id = "";
  name = "";
  color = "";
  expansion = "";
  banner = "";
  move = null;
  warrior = 0;
  spirit = 0;
  virtues = [];
  kingdom = null;

  constructor() {
    super();

    const data = this.loadStorage();

    Object.keys(data).forEach((key) => {
      if (key === "virtues") {
        data[key].forEach((virtue) => {
          this.virtues.push(new Virtue(virtue));
        });
        return;
      } else if (key === "kingdom") {
        if (data[key]) {
          this.kingdom = new Kingdom(data[key]);
        }
        return;
      }

      this[key] = data[key];
    });

    this.addListener();
  }

  addListener() {
    document.getElementById("virtues").addEventListener("click", (e) => {
      if (e.target.dataset.action === "toggle") {
        this.toggleVirtue(e.target.value);
      }
    });
  }

  setHero(heroId) {
    const hero = HEROES.find((hero) => hero.id === heroId);

    if (!hero) {
      this.id = "";
      this.virtues = [];
      this.updateStorage();
      return;
    }

    Object.keys(hero).forEach((key) => {
      if (key === "virtues") {
        this.virtues = [];
        hero[key].forEach((virtue) => {
          this.virtues.push(new Virtue(virtue));
        });
        return;
      }

      this[key] = hero[key];
    });

    this.updateStorage();
  }

  // Swap a virtue slot for an alternate virtue, or restore the hero's default
  // when alternateId is empty. The slot id is kept so the existing page
  // elements and highlights keep working.
  replaceVirtue(slotId, alternateId) {
    const index = this.virtues.findIndex((virtue) => virtue.id === slotId);

    if (index === -1) {
      return;
    }

    if (!alternateId) {
      this.virtues[index] = new Virtue(this.defaultVirtue(slotId));
    } else {
      const alternate = ALTERNATE_LOCKED_VIRTUES.find((virtue) => virtue.id === alternateId);

      this.virtues[index] = new Virtue({
        ...alternate,
        id: slotId,
        alternateId: alternate.id,
        active: false,
      });
    }

    this.updateStorage();
  }

  defaultVirtue(slotId) {
    const hero = HEROES.find((hero) => hero.id === this.id);

    return hero?.virtues.find((virtue) => virtue.id === slotId);
  }

  setKingdom(regionId) {
    const region = REGIONS.find((region) => region.id === regionId);

    // No region means the selector was set back to "---".
    this.kingdom = region ? new Kingdom(region) : null;

    this.updateStorage();
  }

  replaceChampionVirtue(alternateId) {
    this.kingdom?.replaceVirtue(alternateId);
    this.updateStorage();
  }

  toggleVirtue(virtueId) {
    this.#findVirtue(virtueId).toggle();

    this.updateStorage();
  }

  start() {
    this.virtues.forEach((virtue) => virtue.start());
    this.kingdom.start();

    Hero.MANAGED_ELEMENT_IDS.forEach((elementId) => document.getElementById(elementId).classList.remove("hidden"));
  }

  render() {
    this.start();

    const heroName = document.getElementById("hero-name");
    heroName.innerHTML = this.name;
    const heroBackground = document.getElementById("hero-background");
    heroBackground.style.background = this.color;

    const banner = document.getElementById("banner-description");
    banner.innerHTML = this.banner;
    const movement = document.getElementById("movement");
    movement.innerHTML = this.move;

    this.virtues.forEach((virtue) => virtue.render());
    this.kingdom.render();
  }

  reset() {
    super.reset();

    // Clean up old properties that are no longer used.
    // Only needed for those that played the game before this point.
    ["_id", "_name", "_expansion", "_banner", "_move", "_virtues", "_kingdom"].forEach(
      (property) => delete this[property],
    );

    this.updateStorage();

    Hero.MANAGED_ELEMENT_IDS.forEach((elementId) => document.getElementById(elementId).classList.add("hidden"));
  }

  regionsOrderedFromHeroesView() {
    if (!this.valid()) {
      return [];
    }

    const regions = REGIONS.map((region) => region.id);

    const index = regions.indexOf(this.kingdom.id);

    const sortedRegions = regions.splice(index);
    sortedRegions.push(...regions);

    return sortedRegions;
  }

  valid() {
    return this.id !== "" && this.kingdom !== null;
  }

  get storageKey() {
    return "hero";
  }

  #findVirtue(virtueId) {
    return this.virtues.find((v) => v.id === virtueId);
  }
}
