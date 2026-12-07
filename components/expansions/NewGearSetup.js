import { BASE_GEAR_IDS, GEAR } from "../../data/gear.js";

// An add-on expansion setup. When new gear is included the host randomly picks
// which gear is in the game, and the remote players enter that choice here.
export class NewGearSetup {
  static GEAR_COUNT = 6;

  constructor(expansionModel) {
    this.expansionModel = expansionModel;

    this.addListeners();
  }

  addListeners() {
    this.#checkboxElement().addEventListener("change", (e) => {
      // Start from the base game's gear, so swapping a few in is quick.
      if (e.target.checked && this.expansionModel.gearIds.length === 0) {
        this.expansionModel.gearIds = [...BASE_GEAR_IDS];
      }

      this.expansionModel.newGear = e.target.checked;

      this.render();
    });

    this.#setupElement().addEventListener("change", (e) => {
      if (e.target.dataset.action === "toggle-gear") {
        this.#toggleGear(e.target.value, e.target.checked);
      }
    });
  }

  enabled() {
    return this.expansionModel.newGear;
  }

  render() {
    this.#checkboxElement().checked = this.enabled();

    const element = this.#setupElement();

    if (!this.enabled()) {
      element.replaceChildren();
      element.classList.add("hidden");
      return;
    }

    const gearHTML = GEAR.map(
      (gear) => `
      <div>
        <label>
          <input type="checkbox" data-action="toggle-gear" value="${gear.id}">
          ${gear.name}
        </label>
      </div>
      `,
    ).join("");

    element.innerHTML = `
      <div id="new-gear-selection">
        Gear in this game (choose ${NewGearSetup.GEAR_COUNT}):
        ${gearHTML}
      </div>
    `;
    element.classList.remove("hidden");

    this.updateSelectorValues();
  }

  updateSelectorValues() {
    const gearIds = this.expansionModel.gearIds;

    this.#setupElement()
      .querySelectorAll('[data-action="toggle-gear"]')
      .forEach((checkbox) => {
        checkbox.checked = gearIds.includes(checkbox.value);
      });
  }

  valid() {
    return !this.enabled() || this.expansionModel.gearIds.length === NewGearSetup.GEAR_COUNT;
  }

  invalidMessage() {
    return `Choose exactly ${NewGearSetup.GEAR_COUNT} gear (${this.expansionModel.gearIds.length} chosen).`;
  }

  #toggleGear(gearId, checked) {
    const gearIds = this.expansionModel.gearIds.filter((id) => id !== gearId);

    if (checked) {
      gearIds.push(gearId);
    }

    this.expansionModel.gearIds = gearIds;
  }

  #checkboxElement() {
    return document.getElementById("new-gear-checkbox");
  }

  #setupElement() {
    return document.getElementById("new-gear-setup");
  }
}
