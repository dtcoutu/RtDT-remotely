import { Metadata } from "../Metadata.js";

export class CardArray extends Array {
  get allowMultiple() {
    throw new Error('allowMultiple getter must be defined');
  }

  get cards() {
    throw new Error('cards getter must be defined');
  }

  get type() {
    throw new Error('type getter must be defined');
  }

  addCard(cardId) {
    const card = structuredClone(this.cards.find(c => c.id === cardId));

    if (card.system?.charge) {
      card.currentCharges = card.system.charge;
    }

    if (this.allowMultiple) {
      let existingCard = this.find(i => i.id === card.id);

      if (existingCard) {
        existingCard.count++;
        this.updateCardCount(existingCard);
      } else {
        card.count = 1;
        this.push(card);
        this.renderCard(card);
        new Metadata().add(card);
      }
    } else {
      this.push(card);
      this.renderCard(card);
      new Metadata().add(this.metadataSource(card));
    }
  }

  // Whether a card can be offered in the selector, given the cards already held.
  canAdd(item) {
    return this.allowMultiple || !this.some((card) => card.id === item.id);
  }

  // What identifies a held card on the page and in the Metadata. Card types
  // that can hold separate copies of one card override this.
  cardKey(card) {
    return card.id;
  }

  // What is registered with the Metadata for a held card.
  metadataSource(card) {
    return card;
  }

  removeCard(cardKey) {
    const index = this.findIndex(card => this.cardKey(card) === cardKey);

    if (index === -1) return;

    const card = this[index];

    if (this[index].count > 1) {
      this[index].count--;
      this.updateCardCount(card);
    } else {
      this.splice(index, 1);
      this.removeRenderedCard(card);
      new Metadata().remove(this.metadataSource(card));

      if (this.cards.length === 1) {
        this.findSelectButton.removeAttribute('disabled');
      }
    }
  }

  updateCharge(cardKey, chargeChange) {
    const index = this.findIndex(card => this.cardKey(card) === cardKey);

    if (index === -1) return;

    const card = this[index];

    card.currentCharges += chargeChange;

    // TODO: Are treasures discarded after their last charge is used?

    this.updateCardCharge(card);
  }

  render() {
    this.forEach(card => this.renderCard(card));

    if (this.cards.length === 0) {
      this.findSelectButton.setAttribute('disabled', 'true');
    }
  }

  renderCard(card) {
    this.findListElement().appendChild(this.buildCardElement(card));
  }

  // Re-render a held card in place, e.g. after it changed.
  replaceRenderedCard(card) {
    const oldElement = document.getElementById(this.elementId(card));
    const newElement = this.buildCardElement(card);

    if (oldElement.classList.contains('highlight')) {
      newElement.classList.add('highlight');
    }

    oldElement.replaceWith(newElement);
  }

  buildCardElement(card) {
    return this.#createElementFromHTML(`
    <li id="${this.elementId(card)}" class="card" data-card-id="${this.cardKey(card)}" data-card-type="${card.type}">
      <div class="card-header">
        <button data-action="remove">X</button>
        <span>${card.name}</span>
        ${this.cardHeader(card)}
      </div>
      <div class="card-body">
        ${this.cardBody(card)}
      </div>
    </li>
    `);
  }

  cardHeader(_card) {
    throw new Error('cardHeader method must be defined');
  }

  cardBody(_card) {
    throw new Error('cardBody method must be defined');
  }

  updateCardCount(card) {
    const countElement = document.querySelector(`#${this.elementId(card)} div.card-header span.count`);
    countElement.textContent = `x${card.count}`;
  }

  updateCardCharge(card) {
    const chargeElement = document.querySelector(`#${this.elementId(card)} span.charges`);
    chargeElement.textContent = card.currentCharges;
  }

  removeRenderedCard(card) {
    const cardElement = document.getElementById(this.elementId(card));
    cardElement.remove();
  }

  elementId(card) {
    return this.type + '-' + this.cardKey(card);
  }

  findAddButton() {
    return document.getElementById(this.type + '-add');
  }

  findCancelButton() {
    return document.getElementById(this.type + '-cancel');
  }

  findContainerElement() {
    return document.getElementById(this.type + '-cards');
  }

  findListElement() {
    return document.getElementById(this.type + '-list');
  }

  findSelectButton() {
    return document.getElementById(this.type + '-select');
  }

  findSelector() {
    return document.getElementById(this.type + '-selector');
  }

  #createElementFromHTML(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content.firstChild;
  }
}
