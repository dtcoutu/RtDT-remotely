import { BASE_GEAR_IDS, GEAR, GEAR_UPGRADES } from "../../data/gear.js";
import { Metadata } from "../Metadata.js";
import { CardArray } from "./CardArray.js";

// Held gear. Each copy has a `uid` (separate copies of one gear are allowed
// when a virtue grants it) and an `upgrade` (a GEAR_UPGRADES entry, or null).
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

  // Gear saved before copies had a uid can only be the single copy of its id.
  cardKey(card) {
    return card.uid ?? card.id;
  }

  metadataSource(card) {
    return { ...card, id: this.cardKey(card) };
  }

  // A held gear is offered again only when duplicates are allowed and every
  // copy already held is upgraded, so at most one copy is ever plain.
  canAdd(item) {
    if (!this.some((card) => card.id === item.id)) return true;

    return new Metadata().allowsUpgradedDuplicates() && this.#plainCopies(item.id).length === 0;
  }

  addCard(cardId) {
    const card = structuredClone(this.cards.find((c) => c.id === cardId));
    card.uid = this.#nextUid(cardId);
    card.upgrade = null;

    this.push(card);
    this.renderCard(card);
    new Metadata().add(this.metadataSource(card));

    this.#rerenderAll();
  }

  removeCard(cardKey) {
    const card = this.#findCard(cardKey);

    if (card?.upgrade) {
      new Metadata().remove(this.#upgradeSource(card));
    }

    super.removeCard(cardKey);

    this.#rerenderAll();
  }

  upgradeCard(cardKey, upgradeId) {
    const card = this.#findCard(cardKey);
    const upgrade = this.#unusedUpgrades().find((u) => u.id === upgradeId);

    if (!card || card.upgrade || !upgrade) return;

    card.upgrade = structuredClone(upgrade);
    new Metadata().add(this.#upgradeSource(card));

    this.#rerenderAll();
  }

  removeUpgrade(cardKey) {
    const card = this.#findCard(cardKey);

    if (!card?.upgrade) return;

    if (this.#plainCopies(card.id).length > 0) {
      alert('Another copy of this gear has no upgrade, so this one must keep its upgrade.');
      return;
    }

    new Metadata().remove(this.#upgradeSource(card));
    card.upgrade = null;

    this.#rerenderAll();
  }

  cardHeader(_card) { return ''; }

  cardBody(card) {
    return `
    <span>${card.description}</span>
    ${this.#upgradeHTML(card)}
    `;
  }

  #upgradeHTML(card) {
    if (card.upgrade) {
      return `
      <div class="gear-upgrade">
        <button data-action="remove-upgrade" title="Remove upgrade">X</button>
        Upgrade: <strong>${card.upgrade.name}</strong>
        <div>${card.upgrade.description}</div>
      </div>
      `;
    }

    const unusedUpgrades = this.#unusedUpgrades();

    if (unusedUpgrades.length === 0) {
      return '';
    }

    const options = unusedUpgrades.map((u) => `<option value="${u.id}">${u.name}</option>`).join('');
    const controls = `
      <select data-role="upgrade-choice">${options}</select>
      <button data-action="upgrade">Upgrade</button>
    `;

    if (new Metadata().canUpgradeGear()) {
      return `<div class="gear-upgrade">${controls}</div>`;
    }

    // Heroes who can't upgrade may still be traded upgraded gear, so they can
    // record it, but tucked away.
    return `
    <details class="gear-upgrade gear-upgrade-received">
      <summary>Received upgraded?</summary>
      ${controls}
    </details>
    `;
  }

  // A player has one of each upgrade, so one already on a gear can't be used again.
  #unusedUpgrades() {
    const used = this.filter((card) => card.upgrade).map((card) => card.upgrade.id);

    return GEAR_UPGRADES.filter((upgrade) => !used.includes(upgrade.id));
  }

  // Each card's upgrade choices depend on the upgrades on the other cards.
  #rerenderAll() {
    this.forEach((card) => this.replaceRenderedCard(card));
  }

  // The upgrade is registered under the gear copy's key, so its Advantages
  // highlight that gear card.
  #upgradeSource(card) {
    return { type: this.type, id: this.cardKey(card), system: card.upgrade.system };
  }

  #plainCopies(gearId) {
    return this.filter((card) => card.id === gearId && !card.upgrade);
  }

  #findCard(cardKey) {
    return this.find((card) => this.cardKey(card) === cardKey);
  }

  #nextUid(gearId) {
    const used = new Set(this.map((card) => this.cardKey(card)));

    if (!used.has(gearId)) return gearId;

    let n = 2;
    while (used.has(`${gearId}-${n}`)) n++;

    return `${gearId}-${n}`;
  }
}
