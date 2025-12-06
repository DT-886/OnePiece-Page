/**
 * Character Manager - ES6 Class Module
 * Manages One Piece character data
 */

export class CharacterManager {
  constructor() {
    this.characters = [];
  }

  /**
   * Set characters array
   * @param {Array} characters - Array of character objects
   */
  setCharacters(characters) {
    if (Array.isArray(characters)) {
      this.characters = [...characters]; // Use spread operator for immutability
    } else {
      console.warn('Characters must be an array');
      this.characters = [];
    }
  }

  /**
   * Get all characters
   * @returns {Array} Array of character objects
   */
  getCharacters() {
    return this.characters;
  }

  /**
   * Add a single character
   * @param {Object} character - Character object to add
   */
  addCharacter(character) {
    this.characters.push({ ...character });
  }

  /**
   * Find character by name
   * @param {String} name - Name of the character to find
   * @returns {Object|undefined} Character object or undefined
   */
  findCharacterByName(name) {
    return this.characters.find(char => 
      char.name.toLowerCase() === name.toLowerCase()
    );
  }

  /**
   * Filter characters by crew
   * @param {String} crew - Crew name to filter by
   * @returns {Array} Filtered array of character objects
   */
  getCharactersByCrew(crew) {
    return this.characters.filter(char => 
      char.crew && char.crew.toLowerCase() === crew.toLowerCase()
    );
  }

  /**
   * Get unique crews from characters
   * @returns {Array} Array of unique crew names
   */
  getCrews() {
    const crews = new Set();
    this.characters.forEach(char => {
      if (char.crew) {
        crews.add(char.crew);
      }
    });
    return Array.from(crews);
  }
}