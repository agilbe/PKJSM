// Types for Pokemon

// TODO: complete
export interface Pokemon {
    id: number;
    name: string;
    types: PokemonType[];
}

// TODO: complete
export interface PokemonMetadata {
    species: Pokemon;
    level: number;
    nickname?: string;
}

export enum PokemonType {
    NORMAL = 'Normal',
    FIRE = 'Fire',
    WATER = 'Water',
    GRASS = 'Grass',
    ELECTRIC = 'Electric',
    ICE = 'Ice',
    FIGHTING = 'Fighting',
    POISON = 'Poison',
    GROUND = 'Ground',
    FLYING = 'Flying',
    PSYCHIC = 'Psychic',
    BUG = 'Bug',
    ROCK = 'Rock',
    GHOST = 'Ghost',
    DARK = 'Dark',
    DRAGON = 'Dragon',
    STEEL = 'Steel',
    FAIRY = 'Fairy',
}
