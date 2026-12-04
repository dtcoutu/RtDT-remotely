import { ALTERNATE_LOCKED_VIRTUES } from "../../data/alternate_virtues.js";

// An add-on expansion setup: it can be used alongside any other expansion, so it
// only manages its own section and decides for itself whether to show.
export class AlternateVirtuesSetup {
  constructor(expansionModel, heroModel) {
    this.expansionModel = expansionModel;
    this.heroModel = heroModel;

    this.addListeners();
  }

  addListeners() {
    this.#checkboxElement().addEventListener("change", (e) => {
      this.expansionModel.alternateVirtues = e.target.checked;

      if (!e.target.checked) {
        this.#restoreDefaults();
      }

      this.render();
    });

    this.#setupElement().addEventListener("change", (e) => {
      if (e.target.dataset.action === "select") {
        this.heroModel.replaceVirtue(e.target.dataset.slot, e.target.value);
      }
    });

    // HeroSetup registers its listener on the hero selector first, so the hero
    // has already been changed by the time this runs.
    document.getElementById("hero-selector").addEventListener("change", () => {
      this.render();
    });
  }

  enabled() {
    return this.expansionModel.alternateVirtues;
  }

  render() {
    this.#checkboxElement().checked = this.enabled();

    const element = this.#setupElement();

    if (!this.enabled() || this.heroModel.id === "") {
      element.replaceChildren();
      element.classList.add("hidden");
      return;
    }

    const alternateOptionsHTML = ALTERNATE_LOCKED_VIRTUES.map(
      (virtue) => `<option value="${virtue.id}">${virtue.name}</option>`,
    ).join("");

    const slotsHTML = this.#swappableSlots()
      .map(
        (slot) => `
        <div>
          <label>
            <select data-action="select" data-slot="${slot.id}">
              <option value="">${this.#defaultVirtueName(slot.id)} (default)</option>
              ${alternateOptionsHTML}
            </select>
          </label>
        </div>
        `,
      )
      .join("");

    element.innerHTML = `
      <div id="alternate-virtues-slots">
        Locked virtues:
        ${slotsHTML}
      </div>
    `;
    element.classList.remove("hidden");

    this.updateSelectorValues();
  }

  updateSelectorValues() {
    this.#swappableSlots().forEach((slot) => {
      const selector = this.#setupElement().querySelector(`[data-slot="${slot.id}"]`);

      if (selector) {
        selector.value = slot.alternateId ?? "";
      }
    });
  }

  valid() {
    if (!this.enabled()) {
      return true;
    }

    const chosen = this.#swappableSlots()
      .map((slot) => slot.alternateId)
      .filter((id) => id);

    return new Set(chosen).size === chosen.length;
  }

  invalidMessage() {
    return "Each alternate virtue can only be chosen once.";
  }

  // Locked virtues are the ones that are bought during the game.
  #swappableSlots() {
    return this.heroModel.virtues.filter((virtue) => !virtue.permanent);
  }

  // Only touch swapped slots, so other virtues keep their bought state.
  #restoreDefaults() {
    this.#swappableSlots()
      .filter((slot) => slot.alternateId)
      .forEach((slot) => this.heroModel.replaceVirtue(slot.id, ""));
  }

  #defaultVirtueName(slotId) {
    return this.heroModel.defaultVirtue(slotId)?.name ?? slotId;
  }

  #checkboxElement() {
    return document.getElementById("alternate-virtues-checkbox");
  }

  #setupElement() {
    return document.getElementById("alternate-virtues-setup");
  }
}
