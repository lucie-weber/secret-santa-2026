// Puzzle 2: Bazar Blot. Your buddy is dealt 8 cards and clicks the two that make
// "blot": the King and the Queen of the trump suit.
//
// A cards puzzle (type 'cards' in src/game/rounds.js) exports:
//   getTitle(), getQuestion(), getHint() → the texts above the cards
//   getHand()                            → the cards, left to right
//   getPickCount()                       → how many cards to pick
//   checkAnswer(pickedIds)               → true when the picked cards solve the puzzle

const SUIT_SYMBOLS = { spades: '♠', hearts: '♥', diamonds: '♦', clubs: '♣' }
const RANK_NAMES = { A: 'Ace', K: 'King', Q: 'Queen', J: 'Jack' }

const TRUMP = 'diamonds' // if you change it, change the trump in getQuestion() too
const BLOT_RANKS = ['K', 'Q']

// The hand, left to right. Each picture is public/cards/<rank>-<suit>.png, e.g. K-diamonds.png.
// Traps: K♦ Q♦ J♦ is a terz, A♦ K♦ Q♦ J♦ is a fifty, and there are two kings.
const HAND = [
  ['K', 'spades'],
  ['K', 'diamonds'],
  ['Q', 'diamonds'],
  ['J', 'diamonds'],
  ['10', 'clubs'],
  ['A', 'diamonds'],
  ['9', 'hearts'],
  ['8', 'spades'],
]

function cardId(rank, suit) {
  return `${rank}${SUIT_SYMBOLS[suit]}`
}

export function getTitle() {
  return 'ԲՌՆԻ՛ ԲԼՈՏ-ՌԵԲԼՈՏԸ'
}

export function getQuestion() {
  return `Քեզ 8 թուղթ ա ընկել։ Կոզիրը՝ ♦ քյարփինջ։
Սեղմի՛ էն 2 քարտը, որոնք բլոտ են անում։`
}

export function getHint() {
  return 'Ոչ թերզ ա, ոչ հիսուն, ոչ չորս թուղթ… մենակ բլոտը'
}

export function getHand() {
  return HAND.map(([rank, suit]) => ({
    id: cardId(rank, suit),
    name: `${RANK_NAMES[rank] ?? rank} of ${suit}`,
    image: `/cards/${rank}-${suit}.png`,
  }))
}

export function getPickCount() {
  return BLOT_RANKS.length
}

export function checkAnswer(pickedIds) {
  const blot = BLOT_RANKS.map((rank) => cardId(rank, TRUMP))
  return pickedIds.length === blot.length && blot.every((id) => pickedIds.includes(id))
}
