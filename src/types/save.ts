// Types for Pokemon save file data
export interface SaveFile {
  fileName: string;
  filePath?: string;
  data: ArrayBuffer;
  metadata: SaveMetadata;
}

export interface SaveMetadata {
  game: PokemonGame;
  trainerName: string;
  trainerId: string;
  playTime: string;
  badges: number;
  pokedexSeen: number;
  pokedexCaught: number;
}

export enum PokemonGame {
  UNKNOWN = 'Unknown',
  RED_BLUE = 'Red/Blue',
  YELLOW = 'Yellow',
  GOLD_SILVER = 'Gold/Silver',
  CRYSTAL = 'Crystal',
  RUBY_SAPPHIRE = 'Ruby/Sapphire',
  EMERALD = 'Emerald',
  FIRERED_LEAFGREEN = 'FireRed/LeafGreen',
  DIAMOND_PEARL = 'Diamond/Pearl',
  PLATINUM = 'Platinum',
  HEARTGOLD_SOULSILVER = 'HeartGold/SoulSilver',
  BLACK_WHITE = 'Black/White',
  BLACK2_WHITE2 = 'Black 2/White 2',
}
