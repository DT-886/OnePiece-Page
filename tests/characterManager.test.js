/**
 * CharacterManager Tests - ES6 Module
 */

import { CharacterManager } from '../src/managers/CharacterManager.js';

describe('CharacterManager', () => {
  let characterManager;

  beforeEach(() => {
    characterManager = new CharacterManager();
  });

  test('should initialize with empty characters array', () => {
    expect(characterManager.getCharacters()).toEqual([]);
  });

  test('should set characters correctly', () => {
    const mockCharacters = [
      { name: 'Luffy', crew: 'Straw Hat Pirates' },
      { name: 'Zoro', crew: 'Straw Hat Pirates' }
    ];
    
    characterManager.setCharacters(mockCharacters);
    expect(characterManager.getCharacters()).toEqual(mockCharacters);
  });

  test('should add a single character', () => {
    const character = { name: 'Nami', crew: 'Straw Hat Pirates' };
    characterManager.addCharacter(character);
    
    expect(characterManager.getCharacters()).toHaveLength(1);
    expect(characterManager.getCharacters()[0]).toEqual(character);
  });

  test('should find character by name', () => {
    const luffy = { name: 'Luffy', crew: 'Straw Hat Pirates' };
    const zoro = { name: 'Zoro', crew: 'Straw Hat Pirates' };
    
    characterManager.setCharacters([luffy, zoro]);
    
    const foundCharacter = characterManager.findCharacterByName('Luffy');
    expect(foundCharacter).toEqual(luffy);
  });

  test('should get characters by crew', () => {
    const strawHats = [
      { name: 'Luffy', crew: 'Straw Hat Pirates' },
      { name: 'Zoro', crew: 'Straw Hat Pirates' },
      { name: 'Enemy', crew: 'Marines' }
    ];
    
    characterManager.setCharacters(strawHats);
    const crewMembers = characterManager.getCharactersByCrew('Straw Hat Pirates');
    
    expect(crewMembers).toHaveLength(2);
    expect(crewMembers.every(char => char.crew === 'Straw Hat Pirates')).toBe(true);
  });

  test('should get unique crews', () => {
    const characters = [
      { name: 'Luffy', crew: 'Straw Hat Pirates' },
      { name: 'Zoro', crew: 'Straw Hat Pirates' },
      { name: 'Aokiji', crew: 'Marines' }
    ];
    
    characterManager.setCharacters(characters);
    const crews = characterManager.getCrews();
    
    expect(crews).toContain('Straw Hat Pirates');
    expect(crews).toContain('Marines');
    expect(crews).toHaveLength(2);
  });
});