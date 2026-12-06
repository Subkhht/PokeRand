export interface TrainerSpriteDef {
  id: string
  name: string
  sprite: string
  price: number
}

const sprite = (id: string): string => `https://play.pokemonshowdown.com/sprites/trainers/${id}.png`

export const DEFAULT_TRAINER_SPRITE = 'red'

export const TRAINER_SPRITES: TrainerSpriteDef[] = [
  { id: 'red', name: 'Red', sprite: sprite('red'), price: 0 },
  { id: 'blue', name: 'Blue', sprite: sprite('blue'), price: 60 },
  { id: 'brendan', name: 'Brendan', sprite: sprite('brendan'), price: 80 },
  { id: 'may', name: 'May', sprite: sprite('may'), price: 80 },
  { id: 'dawn', name: 'Dawn', sprite: sprite('dawn'), price: 90 },
  { id: 'lucas', name: 'Lucas', sprite: sprite('lucas'), price: 90 },
  { id: 'hilda', name: 'Hilda', sprite: sprite('hilda'), price: 100 },
  { id: 'hilbert', name: 'Hilbert', sprite: sprite('hilbert'), price: 100 },
  { id: 'serena', name: 'Serena', sprite: sprite('serena'), price: 110 },
  { id: 'calem', name: 'Calem', sprite: sprite('calem'), price: 110 },
  { id: 'akari', name: 'Akari', sprite: sprite('akari'), price: 130 },
  { id: 'rei', name: 'Rei', sprite: sprite('rei'), price: 130 },
  { id: 'marnie', name: 'Marnie', sprite: sprite('marnie'), price: 140 },
  { id: 'raihan', name: 'Raihan', sprite: sprite('raihan'), price: 140 },
  { id: 'giovanni', name: 'Giovanni', sprite: sprite('giovanni'), price: 120 },
  { id: 'sabrina', name: 'Sabrina', sprite: sprite('sabrina'), price: 110 },
  { id: 'misty', name: 'Misty', sprite: sprite('misty'), price: 100 },
  { id: 'brock', name: 'Brock', sprite: sprite('brock'), price: 100 },
  { id: 'cynthia', name: 'Cynthia', sprite: sprite('cynthia'), price: 200 },
  { id: 'steven', name: 'Steven', sprite: sprite('steven'), price: 190 },
  { id: 'lance', name: 'Lance', sprite: sprite('lance'), price: 180 },
  { id: 'diantha', name: 'Diantha', sprite: sprite('diantha'), price: 190 },
  { id: 'leon', name: 'Leon', sprite: sprite('leon'), price: 220 },
  { id: 'oak', name: 'Professor Oak', sprite: sprite('oak'), price: 250 },
  { id: 'erika', name: 'Erika', sprite: sprite('erika'), price: 100 },
  { id: 'koga', name: 'Koga', sprite: sprite('koga'), price: 100 },
  { id: 'blaine', name: 'Blaine', sprite: sprite('blaine'), price: 110 },
  { id: 'bruno', name: 'Bruno', sprite: sprite('bruno'), price: 140 },
  { id: 'falkner', name: 'Falkner', sprite: sprite('falkner'), price: 90 },
  { id: 'whitney', name: 'Whitney', sprite: sprite('whitney'), price: 100 },
  { id: 'morty', name: 'Morty', sprite: sprite('morty'), price: 110 },
  { id: 'jasmine', name: 'Jasmine', sprite: sprite('jasmine'), price: 110 },
  { id: 'clair', name: 'Clair', sprite: sprite('clair'), price: 140 },
  { id: 'roxanne', name: 'Roxanne', sprite: sprite('roxanne'), price: 90 },
  { id: 'flannery', name: 'Flannery', sprite: sprite('flannery'), price: 110 },
  { id: 'norman', name: 'Norman', sprite: sprite('norman'), price: 120 },
  { id: 'winona', name: 'Winona', sprite: sprite('winona'), price: 120 },
  { id: 'roark', name: 'Roark', sprite: sprite('roark'), price: 100 },
  { id: 'gardenia', name: 'Gardenia', sprite: sprite('gardenia'), price: 100 },
  { id: 'fantina', name: 'Fantina', sprite: sprite('fantina'), price: 120 },
  { id: 'volkner', name: 'Volkner', sprite: sprite('volkner'), price: 140 },
  { id: 'elesa', name: 'Elesa', sprite: sprite('elesa'), price: 130 },
  { id: 'skyla', name: 'Skyla', sprite: sprite('skyla'), price: 130 },
  { id: 'drayden', name: 'Drayden', sprite: sprite('drayden'), price: 140 },
  { id: 'korrina', name: 'Korrina', sprite: sprite('korrina'), price: 120 },
  { id: 'valerie', name: 'Valerie', sprite: sprite('valerie'), price: 130 },
  { id: 'hala', name: 'Hala', sprite: sprite('hala'), price: 130 },
  { id: 'olivia', name: 'Olivia', sprite: sprite('olivia'), price: 140 },
  { id: 'milo', name: 'Milo', sprite: sprite('milo'), price: 100 },
  { id: 'nessa', name: 'Nessa', sprite: sprite('nessa'), price: 110 },
  { id: 'bea', name: 'Bea', sprite: sprite('bea'), price: 130 },
  { id: 'allister', name: 'Allister', sprite: sprite('allister'), price: 130 },
  { id: 'piers', name: 'Piers', sprite: sprite('piers'), price: 150 },
  { id: 'iono', name: 'Iono', sprite: sprite('iono'), price: 130 },
  { id: 'grusha', name: 'Grusha', sprite: sprite('grusha'), price: 140 },
  { id: 'guzma', name: 'Guzma', sprite: sprite('guzma'), price: 180 },
  { id: 'lusamine', name: 'Lusamine', sprite: sprite('lusamine'), price: 180 },
  { id: 'cyrus', name: 'Cyrus', sprite: sprite('cyrus'), price: 200 },
  { id: 'ghetsis', name: 'Ghetsis', sprite: sprite('ghetsis'), price: 200 },
  { id: 'lysandre', name: 'Lysandre', sprite: sprite('lysandre'), price: 200 },
  { id: 'rose', name: 'Rose', sprite: sprite('rose'), price: 180 },
]

export function trainerSpriteById(id: string): TrainerSpriteDef {
  return TRAINER_SPRITES.find(entry => entry.id === id) ?? TRAINER_SPRITES[0]
}
