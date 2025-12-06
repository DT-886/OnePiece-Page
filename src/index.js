/**
 * Main Entry Point for OnePiece Page
 * ES6 Module Architecture
 */

import { CharacterManager } from './managers/CharacterManager.js';
import { PageRenderer } from './utils/PageRenderer.js';
import { DataFetcher } from './utils/DataFetcher.js';

class OnePieceApp {
  constructor() {
    this.characterManager = new CharacterManager();
    this.pageRenderer = new PageRenderer();
    this.dataFetcher = new DataFetcher();
    this.init();
  }

  async init() {
    console.log('OnePiece Page App Initializing...');
    await this.loadCharacters();
    this.renderPage();
  }

  async loadCharacters() {
    try {
      const characters = await this.dataFetcher.fetchCharacters();
      this.characterManager.setCharacters(characters);
    } catch (error) {
      console.error('Error loading characters:', error);
    }
  }

  renderPage() {
    const characters = this.characterManager.getCharacters();
    this.pageRenderer.render(characters);
    console.log(`Rendered ${characters.length} characters`);
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new OnePieceApp();
});