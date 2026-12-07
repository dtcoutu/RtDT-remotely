import { ALTERNATE_LOCKED_VIRTUES, DEFAULT_VIRTUE_CHOICE } from "../../data/alternate_virtues.js";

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
    const slots = this.#swappableSlots();

    // Shown when the expansion is on, or when the hero has placeholder slots
    // that must be filled even without the expansion.
    if (slots.length === 0) {
      element.replaceChildren();
      element.classList.add("hidden");
      return;
    }

    const alternateOptionsHTML = ALTERNATE_LOCKED_VIRTUES.map(
      (virtue) => `<option value="${virtue.id}">${virtue.name}</option>`,
    ).join("");

    const slotsHTML = slots
      .map((slot) => {
        // Placeholder slots have no default of their own to keep.
        const defaultOption = this.heroModel.isPlaceholderSlot(slot.id)
          ? ""
          : `<option value="${DEFAULT_VIRTUE_CHOICE}">${this.#defaultVirtueName(slot.id)} (default)</option>`;

        return `
        <div>
          <label>
            <select data-action="select" data-slot="${slot.id}">
              <option value="">---</option>
              ${defaultOption}
              ${alternateOptionsHTML}
            </select>
          </label>
        </div>
        `;
      })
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
        selector.value = slot.alternateId ?? (slot.keptDefault ? DEFAULT_VIRTUE_CHOICE : "");
      }
    });
  }

  valid() {
    return this.invalidMessage() === null;
  }

  invalidMessage() {
    const slots = this.#swappableSlots();

    // Placeholder slots can't keep a default, so they need a real alternate.
    const unfilled = slots.some((slot) => !slot.alternateId && !slot.keptDefault);
    if (unfilled) {
      return "Choose a virtue for each of your hero's locked virtue slots.";
    }

    const chosen = slots.map((slot) => slot.alternateId).filter((id) => id);
    if (new Set(chosen).size !== chosen.length) {
      return "Each alternate virtue can only be chosen once.";
    }

    return null;
  }

  // With the expansion on, every locked virtue (the ones bought during the
  // game) can be swapped. Without it, only placeholder slots, which must be.
  #swappableSlots() {
    if (this.heroModel.id === "") {
      return [];
    }

    return this.heroModel.virtues.filter(
      (virtue) => !virtue.permanent && (this.enabled() || this.heroModel.isPlaceholderSlot(virtue.id)),
    );
  }

  // Called when the expansion is turned off. Only touch swapped slots, so other
  // virtues keep their bought state, and leave placeholder choices alone since
  // those don't depend on the expansion.
  #restoreDefaults() {
    this.heroModel.virtues
      .filter((slot) => (slot.alternateId || slot.keptDefault) && !this.heroModel.isPlaceholderSlot(slot.id))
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
