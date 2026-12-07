import { ALTERNATE_CHAMPION_VIRTUES, DEFAULT_VIRTUE_CHOICE } from "../../data/alternate_virtues.js";

export class AlternateChampionVituresSetup {
  constructor(expansionModel, heroModel) {
    this.expansionModel = expansionModel;
    this.heroModel = heroModel;

    this.addListeners();
  }

  addListeners() {
    this.#checkboxElement().addEventListener("change", (e) => {
      this.expansionModel.alternateChampionVirtues = e.target.checked;

      if (!e.target.checked) {
        this.#restoreDefaults();
      }

      this.render();
    });

    this.#setupElement().addEventListener("change", (e) => {
      if (e.target.dataset.action === "select") {
        this.heroModel.replaceChampionVirtue(e.target.value);
      }
    });

    document.getElementById("kingdom-selector").addEventListener("change", () => {
      this.render();
    });
  }

  enabled() {
    return this.expansionModel.alternateChampionVirtues;
  }

  render() {
    this.#checkboxElement().checked = this.enabled();

    const element = this.#setupElement();

    if (!this.enabled() || !this.heroModel.kingdom) {
      element.replaceChildren();
      element.classList.add("hidden");
      return;
    }

    const alternateOptionsHTML = ALTERNATE_CHAMPION_VIRTUES.map(
      (virtue) => `<option value="${virtue.id}">${virtue.name}</option>`,
    ).join("");

    const slotHTML = `
      <div>
        <label>
          <select data-action="select">
            <option value="">---</option>
            <option value="${DEFAULT_VIRTUE_CHOICE}">${this.#defaultVirtueName()} (default)</option>
            ${alternateOptionsHTML}
          </select>
        </label>
      </div>
    `;

    element.innerHTML = `
      <div id="alternate-champion-virtue-slot">
        Champion virtues:
        ${slotHTML}
      </div>
    `;
    element.classList.remove("hidden");

    this.updateSelectorValues();
  }

  updateSelectorValues() {
    const selector = this.#setupElement().querySelector("select");

    if (selector) {
      const kingdom = this.heroModel.kingdom;
      selector.value = kingdom?.alternateId ?? (kingdom?.keptDefault ? DEFAULT_VIRTUE_CHOICE : "");
    }
  }

  valid() {
    return this.invalidMessage() === null;
  }

  invalidMessage() {
    const kingdom = this.heroModel.kingdom;

    if (this.enabled() && kingdom && !kingdom.alternateId && !kingdom.keptDefault) {
      return "Choose a champion virtue for your home kingdom.";
    }

    return null;
  }

  #restoreDefaults() {
    this.heroModel.replaceChampionVirtue("");
  }

  #defaultVirtueName() {
    return this.heroModel.kingdom?.name;
  }

  #checkboxElement() {
    return document.getElementById("alternate-champion-checkbox");
  }

  #setupElement() {
    return document.getElementById("alternate-champion-setup");
  }
}
