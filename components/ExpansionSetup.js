import { AlliancesExpansionSetup } from "./expansions/AlliancesExpansionSetup.js";
import { CovenantExpansionSetup } from "./expansions/CovenantExpansionSetup.js";
import { AlternateVirtuesSetup } from "./expansions/AlternateVirtuesSetup.js";
import { AlternateChampionVituresSetup } from "./expansions/AlternateChampionVirtuesSetup.js";
import { NewGearSetup } from "./expansions/NewGearSetup.js";

export class ExpansionSetup {
  static NO_EXPANSION = "none";
  static ALLIANCES_EXPANSION = "alliances";
  static COVENANT_EXPANSION = "covenant";

  static EXPANSIONS = [this.NO_EXPANSION, this.ALLIANCES_EXPANSION, this.COVENANT_EXPANSION];

  // This isn't storable so nothing is preserving these details on refresh...
  // Should just lean on the expansionModel.details instead...
  _specificExpansionSetup;
  expansionModel;

  // Add-on expansions can be combined with any other expansion. Each one
  // manages its own section and decides for itself whether to show.
  addOnSetups;

  constructor(expansionModel, heroModel) {
    this.expansionModel = expansionModel;
    this.addOnSetups = [
      new AlternateVirtuesSetup(expansionModel, heroModel),
      new AlternateChampionVituresSetup(expansionModel, heroModel),
      new NewGearSetup(expansionModel),
    ];

    this.addSelectorListener();
    this.addExpansionSetupListener();
  }

  addExpansionSetupListener() {
    this.#getExpansionSetupElement().addEventListener("change", (e) => {
      this._specificExpansionSetup.handleEvent(e);
      this.expansionModel.updateStorage();
    });
  }

  addSelectorListener() {
    this.#getExpansionSelectorElement().addEventListener("change", (e) => {
      if (e.target.name === "expansion") {
        this.expansionModel.setExpansion(e.target.value);
        this.specificExpansion();
      }
    });
  }

  specificExpansion() {
    this.#getExpansionSetupElement().replaceChildren();

    if (this.expansionModel.isNone()) {
      this._specificExpansionSetup = null;
      this.#getExpansionSetupElement().classList.add("hidden");
    } else {
      if (this.expansionModel.isAlliances()) {
        this._specificExpansionSetup = new AlliancesExpansionSetup(this.expansionModel);
      } else if (this.expansionModel.isCovenant()) {
        this._specificExpansionSetup = new CovenantExpansionSetup(this.expansionModel);
      }

      this.#getExpansionSetupElement().classList.remove("hidden");
    }
  }

  updateExpansionSelectorValues() {
    const radio = this.#getExpansionSelectorElement().querySelector(
      `input[name="expansion"][value="${this.expansionModel.expansion}"]`,
    );

    if (radio) {
      radio.checked = true;
    }

    this.specificExpansion();

    if (this._specificExpansionSetup) {
      this._specificExpansionSetup.updateSelectorValues();
    }

    this.renderAddOns();
  }

  renderAddOns() {
    this.addOnSetups.forEach((setup) => setup.render());
  }

  // Returns the message for the first add-on that isn't valid, or null.
  addOnsInvalidMessage() {
    const invalid = this.addOnSetups.find((setup) => !setup.valid());

    return invalid ? invalid.invalidMessage() : null;
  }

  #getExpansionSelectorElement() {
    return document.getElementById("expansion-selector");
  }

  #getExpansionSetupElement() {
    return document.getElementById("expansion-setup");
  }
}
