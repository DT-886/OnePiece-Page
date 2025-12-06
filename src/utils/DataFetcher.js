/**
 * Data Fetcher Utility - ES6 Class Module
 * Handles fetching One Piece character data from API or local sources
 */

export class DataFetcher {
  constructor(apiBase = 'https://api.example.com/onepiece') {
    this.apiBase = apiBase;
  }

  /**
   * Fetch characters from API
   * @returns {Promise<Array>} Promise that resolves to array of character objects
   */
  async fetchCharacters() {
    try {
      // Simulating API call - in a real implementation, this would be an actual fetch
      const characters = await this.simulateFetch();
      return characters;
    } catch (error) {
      console.error('Error fetching characters:', error);
      // Return mock data in case of error
      return this.getMockCharacters();
    }
  }

  /**
   * Simulate API fetch (to be replaced with actual fetch in real implementation)
   * @private
   * @returns {Promise<Array>} Promise that resolves to array of character objects
   */
  async simulateFetch() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In a real implementation, this would be:
    // const response = await fetch(`${this.apiBase}/characters`);
    // if (!response.ok) throw new Error('Failed to fetch characters');
    // return await response.json();
    
    // For now, return mock data
    return this.getMockCharacters();
  }

  /**
   * Get mock character data for demonstration
   * @returns {Array} Array of mock character objects
   */
  getMockCharacters() {
    return [
      {
        id: 1,
        name: 'Monkey D. Luffy',
        crew: 'Straw Hat Pirates',
        bounty: '3,000,000,000 berries',
        description: 'Captain of the Straw Hat Pirates.橡胶果实能力者.',
        image: 'https://example.com/luffy.jpg'
      },
      {
        id: 2,
        name: 'Roronoa Zoro',
        crew: 'Straw Hat Pirates',
        bounty: '1,111,000,000 berries',
        description: 'The world\'s greatest swordsman. Uses three swords style.',
        image: 'https://example.com/zoro.jpg'
      },
      {
        id: 3,
        name: 'Nami',
        crew: 'Straw Hat Pirates',
        bounty: '66,000,000 berries',
        description: 'The Straw Hat\'s navigator. Expert in weather and sea conditions.',
        image: 'https://example.com/nami.jpg'
      },
      {
        id: 4,
        name: 'Usopp',
        crew: 'Straw Hat Pirates',
        bounty: '200,000,000 berries',
        description: 'The Straw Hat\'s sniper and a brave warrior of the sea.',
        image: 'https://example.com/usopp.jpg'
      },
      {
        id: 5,
        name: 'Sanji',
        crew: 'Straw Hat Pirates',
        bounty: '1,032,000,000 berries',
        description: 'The Straw Hat\'s cook. Practitioner of the art of legs.',
        image: 'https://example.com/sanji.jpg'
      }
    ];
  }

  /**
   * Fetch character by ID
   * @param {Number} id - Character ID
   * @returns {Promise<Object>} Promise that resolves to character object
   */
  async fetchCharacterById(id) {
    try {
      const characters = await this.fetchCharacters();
      const character = characters.find(char => char.id === id);
      return character || null;
    } catch (error) {
      console.error(`Error fetching character with ID ${id}:`, error);
      return null;
    }
  }

  /**
   * Fetch characters by crew
   * @param {String} crewName - Name of the crew
   * @returns {Promise<Array>} Promise that resolves to array of character objects
   */
  async fetchCharactersByCrew(crewName) {
    try {
      const characters = await this.fetchCharacters();
      return characters.filter(char => 
        char.crew.toLowerCase() === crewName.toLowerCase()
      );
    } catch (error) {
      console.error(`Error fetching characters from crew ${crewName}:`, error);
      return [];
    }
  }
}