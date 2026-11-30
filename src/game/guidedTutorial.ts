export interface GuidedTutorialTip {
  anchors: string[]
  title: { es: string; en: string }
  body: { es: string; en: string }
}

export const GUIDED_TUTORIAL_TIPS: Record<'route' | 'battle' | 'rest' | 'shop' | 'final', GuidedTutorialTip> = {
  route: {
    anchors: ['topbar', 'route', 'team', 'inventory'],
    title: { es: 'Tu aventura empieza aquí', en: 'Your adventure starts here' },
    body: {
      es: 'Arriba tienes el dinero de la partida, tus PokéCoins y la ayuda. En el centro está la ruta: pulsa el nodo actual para avanzar. A la izquierda tienes tu equipo y a la derecha el inventario. El tutorial irá avanzando solo mientras juegas.',
      en: 'At the top you have run money, PokéCoins and help. In the center is the route: click the current node to advance. Your team is on the left and your inventory on the right. The tutorial will advance on its own as you play.',
    },
  },
  battle: {
    anchors: ['battle-actions', 'team', 'inventory'],
    title: { es: 'Este es el combate', en: 'This is battle' },
    body: {
      es: 'Elige un movimiento y un objetivo. Los tipos importan: superefectivo hace más daño. Desde el equipo puedes cambiar de Pokémon y desde el inventario usar pociones o Poké Balls para capturar.',
      en: 'Choose a move and a target. Types matter: super-effective attacks deal more damage. From your team you can switch Pokémon, and from the inventory you can use potions or Poké Balls to capture.',
    },
  },
  rest: {
    anchors: ['route'],
    title: { es: 'Un descanso', en: 'A rest stop' },
    body: {
      es: 'Los descansos curan a tu equipo y pueden darte objetos. Aprovéchalos antes de los combates importantes.',
      en: 'Rest stops heal your team and may give you items. Use them before important battles.',
    },
  },
  shop: {
    anchors: ['shop'],
    title: { es: 'La tienda', en: 'The shop' },
    body: {
      es: 'Aquí gastas el dinero de la partida en pociones, Poké Balls y otros objetos. El dinero no pasa a la siguiente partida; las PokéCoins sí.',
      en: 'Spend run money here on potions, Poké Balls and other items. Run money does not carry over; PokéCoins do.',
    },
  },
  final: {
    anchors: [],
    title: { es: '¡Tutorial completado!', en: 'Tutorial complete!' },
    body: {
      es: 'Ya conoces la ruta, el equipo, el inventario, el combate y la tienda. Puedes seguir jugando esta partida de práctica o volver al menú cuando quieras.',
      en: 'You now know the route, team, inventory, battle and shop. You can keep playing this practice run or return to the menu whenever you want.',
    },
  },
}
