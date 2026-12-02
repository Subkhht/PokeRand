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
]

export function trainerSpriteById(id: string): TrainerSpriteDef {
  return TRAINER_SPRITES.find(entry => entry.id === id) ?? TRAINER_SPRITES[0]
}
