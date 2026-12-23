// Everything your buddy reads lives in this file.
// Edit the texts, hiding spots and codes, save, and the page updates.

export const content = {
  // Small signature in the top-left corner of every screen.
  credit: 'Handmade by your Frontend Developer friend with care and humor',

  // Screen 1: your message from Santa. Line breaks are kept as written.
  santaMessage: `Ho ho ho!

Սարգիս! Իմ էլֆերը մի քիչ պատմել են ինձ քո մասին և ես եկել եմ հանելուկներով, որ գիտեմ դու կհավանես.

Երբ պատրաստ լինես, նշիր որ կարդացել ես սա և սեղմիր "Next" կոճակը.`,

  confirmLabel: "I've read Santa's message and I'm ready to play",

  // One entry per puzzle, in the same order as the puzzles:
  // where the code paper is hidden (a short text and/or a photo from public/locations/),
  // and the code written on it. Codes are not case-sensitive.
  // Set location to '' to show only the photo.
  codeHunts: [
    {
      location: 'Where the 1st code paper is hidden',
      photo: '/locations/location1.jpg',
      code: 'SNOW',
    },
    {
      location: 'Where the 2nd code paper is hidden',
      photo: '/locations/location2.jpg',
      code: 'BELL',
    },
    {
      location: 'Where the 3rd code paper is hidden',
      photo: '/locations/location3.jpg',
      code: 'STAR',
    },
  ],

  // Last screen, shown after the third code is found.
  finalMessage: 'You solved every puzzle and found every code. Merry Christmas! 🎄',
  giftLocation: 'Where current gift is hidden', // '' to show only the photo
  giftPhoto: '/locations/finallocation.jpg',

  // GIFs: drop the files into public/gifs/ with these names (or change the names here).
  // A direct https://….gif link works too. A missing file simply shows no GIF.
  gifs: {
    showSeconds: 3, // how long a win/fail GIF stays up before the game goes on
    intro: '/gifs/intro.gif', // above Santa's message (Buddy the Elf)
    wrongAnswer: '/gifs/fail.gif', // when an answer or a code is wrong (sad Stitch)
    puzzleSolved: [
      // one per puzzle, shown right after that puzzle is solved
      '/gifs/success-1.gif', // Winnie the Pooh
      '/gifs/success-2.gif', // "okay"
      '/gifs/success-3.gif', // the hedgehog
    ],
    final: '/gifs/final.gif', // above the congratulations (dancing Santa)
  },

  // The snow maze: pictures of the two hedgehogs, in public/images/.
  maze: {
    playerImage: '/images/hedgehog_gift.png', // the one your buddy moves (carries the gift)
    friendImage: '/images/hedgehog_friend.png', // the one waiting at the house
    celebrateSeconds: 2.5, // how long they hop before "You win!" shows
  },
}
