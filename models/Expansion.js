import { AlliancesExpansion } from "./expansions/AlliancesExpansion.js";
import { CovenantExpansion } from "./expansions/CovenantExpansion.js";
import { Storable } from "./Storable.js";
import { BASE_GEAR_IDS } from "../data/gear.js";

export class Expansion extends Storable {
  static NO_EXPANSION = "none";
  static ALLIANCES_EXPANSION = "alliances";
  static COVENANT_EXPANSION = "covenant";

  static EXPANSIONS = [this.NO_EXPANSION, this.ALLIANCES_EXPANSION, this.COVENANT_EXPANSION];

  _alternateVirtues = false;
  _alternateChampionVirtues = false;
  _newGear = false;
  _gearIds = [];
  _expansion = "";
  _details;

  constructor() {
    super();

    const data = this.loadStorage();

    // Must be set before setExpansion, which writes storage.
    this._alternateVirtues = data._alternateVirtues ?? false;
    this._alternateChampionVirtues = data._alternateChampionVirtues ?? false;
    this._newGear = data._newGear ?? false;
    this._gearIds = data._gearIds ?? [];
    this.setExpansion(data._expansion, data._details);

    this.addListener();
  }

  get alternateVirtues() {
    return this._alternateVirtues;
  }
  get alternateChampionVirtues() {
    return this._alternateChampionVirtues;
  }
  get details() {
    return this._details;
  }
  get expansion() {
    return this._expansion;
  }

  set alternateVirtues(value) {
    this._alternateVirtues = value;
    this.updateStorage();
  }
  set alternateChampionVirtues(value) {
    this._alternateChampionVirtues = value;
    this.updateStorage();
  }

  get newGear() {
    return this._newGear;
  }
  set newGear(value) {
    this._newGear = value;
    this.updateStorage();
  }

  // The gear chosen by the host when new gear is included.
  get gearIds() {
    return this._gearIds;
  }
  set gearIds(value) {
    this._gearIds = value;
    this.updateStorage();
  }

  // The gear in this game: the base game's gear, unless new gear is included,
  // then whatever the host chose.
  availableGearIds() {
    if (this._newGear) {
      return this._gearIds;
    }

    return BASE_GEAR_IDS;
  }

  set expansion(value) {
    this._expansion = value;
    this.updateStorage();
  }

  addListener() {
    this.#getExpansionDetailsElement().addEventListener("click", (e) => {
      this.details.handleEvent(e);
      this.updateStorage();
    });
  }

  isAlliances() {
    return this._expansion === Expansion.ALLIANCES_EXPANSION;
  }

  isCovenant() {
    return this._expansion === Expansion.COVENANT_EXPANSION;
  }

  isNone() {
    return this._expansion === Expansion.NO_EXPANSION;
  }

  setExpansion(expansion, details = null) {
    this._expansion = expansion;

    if (this.isAlliances()) {
      this._details = new AlliancesExpansion(details);
    } else if (this.isCovenant()) {
      this._details = new CovenantExpansion(details);
    } else {
      this._details = null;
    }

    this.updateStorage();
  }

  start() {
    this.#getExpansionDetailsElement().classList.remove("hidden");

    if (this.details) {
      this.details.start();
    }
  }

  reset() {
    if (this.details) {
      this.details.reset();
    }

    this._alternateVirtues = false;
    this._alternateChampionVirtues = false;
    this._newGear = false;
    this._gearIds = [];
    this._expansion = "";
    this._details = null;

    const containerElement = this.#getExpansionDetailsElement();
    containerElement.replaceChildren();
    containerElement.classList.add("hidden");
  }

  render(regionOrder) {
    this.start();

    this.#getExpansionDetailsElement().replaceChildren();

    if (this.details) {
      this.details.render(this.#getExpansionDetailsElement(), regionOrder);
    }
  }

  valid() {
    if (this.isNone()) {
      return true;
    }

    if (this.details === null) {
      return false;
    }

    return this.details.valid();
  }

  get storageKey() {
    return "expansion";
  }

  #getExpansionDetailsElement() {
    return document.getElementById("expansion-details");
  }

  #getSelectorElement() {
    return document.getElementById("expansion-selector");
  }
}
