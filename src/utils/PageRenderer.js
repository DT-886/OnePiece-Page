/**
 * Page Renderer Utility - ES6 Class Module
 * Handles rendering of One Piece character data to the DOM
 */

export class PageRenderer {
  constructor(containerId = '#app') {
    this.container = document.querySelector(containerId);
    if (!this.container) {
      console.warn(`Container with id ${containerId} not found. Creating #app div.`);
      this.createDefaultContainer();
    }
  }

  /**
   * Create default container if not found
   * @private
   */
  createDefaultContainer() {
    const defaultDiv = document.createElement('div');
    defaultDiv.id = 'app';
    document.body.appendChild(defaultDiv);
    this.container = defaultDiv;
  }

  /**
   * Render characters to the page
   * @param {Array} characters - Array of character objects to render
   */
  render(characters) {
    if (!Array.isArray(characters) || characters.length === 0) {
      this.renderEmptyState();
      return;
    }

    const html = this.generateHTML(characters);
    this.container.innerHTML = html;
  }

  /**
   * Generate HTML for character list
   * @param {Array} characters - Array of character objects
   * @returns {String} HTML string
   */
  generateHTML(characters) {
    const characterCards = characters.map(character => this.createCharacterCard(character)).join('');
    
    return `
      <div class="onepiece-page">
        <header>
          <h1>One Piece Characters (${characters.length})</h1>
        </header>
        <main class="characters-container">
          ${characterCards}
        </main>
      </div>
    `;
  }

  /**
   * Create individual character card HTML
   * @param {Object} character - Character object
   * @returns {String} HTML string for a character card
   */
  createCharacterCard(character) {
    const {
      name = 'Unknown',
      crew = 'Unknown Crew',
      bounty = 'Unknown',
      description = 'No description available',
      image = ''
    } = character;

    return `
      <div class="character-card">
        <div class="character-header">
          <h2>${this.escapeHtml(name)}</h2>
          <span class="crew-tag">${this.escapeHtml(crew)}</span>
        </div>
        ${image ? `<img src="${this.escapeHtml(image)}" alt="${this.escapeHtml(name)}" class="character-image">` : ''}
        <div class="character-info">
          <p><strong>Bounty:</strong> ${this.escapeHtml(bounty)}</p>
          <p class="description">${this.escapeHtml(description)}</p>
        </div>
      </div>
    `;
  }

  /**
   * Escape HTML to prevent XSS
   * @param {String} text - Text to escape
   * @returns {String} Escaped text
   */
  escapeHtml(text) {
    if (typeof text !== 'string') return '';
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }

  /**
   * Render empty state when no characters are available
   * @private
   */
  renderEmptyState() {
    this.container.innerHTML = `
      <div class="onepiece-page">
        <header>
          <h1>One Piece Characters</h1>
        </header>
        <main class="empty-state">
          <p>No characters found. Please check back later!</p>
        </main>
      </div>
    `;
  }
}