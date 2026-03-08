const genre = [
  {
    id: 1,
    name: "Action",
  },
  {
    id: 2,
    name: "Adventure",
  },
  {
    id: 3,
    name: "Animation",
  },
  {
    id: 4,
    name: "Comedy",
  },
  {
    id: 5,
    name: "Crime",
  },
  {
    id: 6,
    name: "Documentary",
  },
  {
    id: 7,
    name: "Drama",
  },
  {
    id: 8,
    name: "Family",
  },
  {
    id: 9,
    name: "Fantasy",
  },
  {
    id: 10,
    name: "History",
  },
  {
    id: 11,
    name: "Horror",
  },
  {
    id: 12,
    name: "Music",
  },
  {
    id: 13,
    name: "Mystery",
  },
  {
    id: 14,
    name: "Romance",
  },
  {
    id: 15,
    name: "Science Fiction",
  },
  {
    id: 16,
    name: "TV Movie",
  },
  {
    id: 17,
    name: "Thriller",
  },
  {
    id: 18,
    name: "War",
  },
  {
    id: 19,
    name: "Western",
  },
];

const movie_with_genre_id = [
  // Action
  {
    id: 1,
    name: "Fast Strike",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action1/300/450",
  },
  {
    id: 2,
    name: "Battle Zone",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action2/300/450",
  },
  {
    id: 3,
    name: "Mission Thunder",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action3/300/450",
  },
  {
    id: 4,
    name: "Urban Fighter",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action4/300/450",
  },
  {
    id: 5,
    name: "Shadow Strike",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action5/300/450",
  },
  {
    id: 100,
    name: "Shadow Strike",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action5/300/450",
  },
  {
    id: 101,
    name: "Shadow Strike",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action5/300/450",
  },
  {
    id: 102,
    name: "Shadow Strike",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action5/300/450",
  },
  {
    id: 103,
    name: "Shadow Strike",
    genre_id: 1,
    image_url: "https://picsum.photos/seed/action5/300/450",
  },

  // Adventure
  {
    id: 6,
    name: "Lost Island",
    genre_id: 2,
    image_url: "https://picsum.photos/seed/adventure1/300/450",
  },
  {
    id: 7,
    name: "Jungle Quest",
    genre_id: 2,
    image_url: "https://picsum.photos/seed/adventure2/300/450",
  },
  {
    id: 8,
    name: "Hidden Treasure",
    genre_id: 2,
    image_url: "https://picsum.photos/seed/adventure3/300/450",
  },
  {
    id: 9,
    name: "Mountain Escape",
    genre_id: 2,
    image_url: "https://picsum.photos/seed/adventure4/300/450",
  },
  {
    id: 10,
    name: "Ocean Journey",
    genre_id: 2,
    image_url: "https://picsum.photos/seed/adventure5/300/450",
  },

  // Animation
  {
    id: 11,
    name: "Robot Friends",
    genre_id: 3,
    image_url: "https://picsum.photos/seed/animation1/300/450",
  },
  {
    id: 12,
    name: "Magic Forest",
    genre_id: 3,
    image_url: "https://picsum.photos/seed/animation2/300/450",
  },
  {
    id: 13,
    name: "Little Dragon",
    genre_id: 3,
    image_url: "https://picsum.photos/seed/animation3/300/450",
  },
  {
    id: 14,
    name: "Dreamy Kingdom",
    genre_id: 3,
    image_url: "https://picsum.photos/seed/animation4/300/450",
  },
  {
    id: 15,
    name: "Happy Penguins",
    genre_id: 3,
    image_url: "https://picsum.photos/seed/animation5/300/450",
  },

  // Comedy
  {
    id: 16,
    name: "Laugh Riot",
    genre_id: 4,
    image_url: "https://picsum.photos/seed/comedy1/300/450",
  },
  {
    id: 17,
    name: "Office Chaos",
    genre_id: 4,
    image_url: "https://picsum.photos/seed/comedy2/300/450",
  },
  {
    id: 18,
    name: "Crazy Neighbors",
    genre_id: 4,
    image_url: "https://picsum.photos/seed/comedy3/300/450",
  },
  {
    id: 19,
    name: "Holiday Trouble",
    genre_id: 4,
    image_url: "https://picsum.photos/seed/comedy4/300/450",
  },
  {
    id: 20,
    name: "Funny Wedding",
    genre_id: 4,
    image_url: "https://picsum.photos/seed/comedy5/300/450",
  },

  // Crime
  {
    id: 21,
    name: "City Underworld",
    genre_id: 5,
    image_url: "https://picsum.photos/seed/crime1/300/450",
  },
  {
    id: 22,
    name: "Dark Heist",
    genre_id: 5,
    image_url: "https://picsum.photos/seed/crime2/300/450",
  },
  {
    id: 23,
    name: "Gangland Story",
    genre_id: 5,
    image_url: "https://picsum.photos/seed/crime3/300/450",
  },
  {
    id: 24,
    name: "Silent Witness",
    genre_id: 5,
    image_url: "https://picsum.photos/seed/crime4/300/450",
  },
  {
    id: 25,
    name: "Midnight Robbery",
    genre_id: 5,
    image_url: "https://picsum.photos/seed/crime5/300/450",
  },

  // Documentary
  {
    id: 26,
    name: "Planet Earth Story",
    genre_id: 6,
    image_url: "https://picsum.photos/seed/doc1/300/450",
  },
  {
    id: 27,
    name: "Ocean Depths",
    genre_id: 6,
    image_url: "https://picsum.photos/seed/doc2/300/450",
  },
  {
    id: 28,
    name: "Ancient Civilizations",
    genre_id: 6,
    image_url: "https://picsum.photos/seed/doc3/300/450",
  },
  {
    id: 29,
    name: "Wildlife Journey",
    genre_id: 6,
    image_url: "https://picsum.photos/seed/doc4/300/450",
  },
  {
    id: 30,
    name: "Space Exploration",
    genre_id: 6,
    image_url: "https://picsum.photos/seed/doc5/300/450",
  },

  // Drama
  {
    id: 31,
    name: "Broken Dreams",
    genre_id: 7,
    image_url: "https://picsum.photos/seed/drama1/300/450",
  },
  {
    id: 32,
    name: "Family Secrets",
    genre_id: 7,
    image_url: "https://picsum.photos/seed/drama2/300/450",
  },
  {
    id: 33,
    name: "Last Letter",
    genre_id: 7,
    image_url: "https://picsum.photos/seed/drama3/300/450",
  },
  {
    id: 34,
    name: "The Long Road",
    genre_id: 7,
    image_url: "https://picsum.photos/seed/drama4/300/450",
  },
  {
    id: 35,
    name: "Silent Tears",
    genre_id: 7,
    image_url: "https://picsum.photos/seed/drama5/300/450",
  },

  // Family
  {
    id: 36,
    name: "Holiday Family",
    genre_id: 8,
    image_url: "https://picsum.photos/seed/family1/300/450",
  },
  {
    id: 37,
    name: "The Big Picnic",
    genre_id: 8,
    image_url: "https://picsum.photos/seed/family2/300/450",
  },
  {
    id: 38,
    name: "Happy Home",
    genre_id: 8,
    image_url: "https://picsum.photos/seed/family3/300/450",
  },
  {
    id: 39,
    name: "Kids Adventure",
    genre_id: 8,
    image_url: "https://picsum.photos/seed/family4/300/450",
  },
  {
    id: 40,
    name: "Grandpa Stories",
    genre_id: 8,
    image_url: "https://picsum.photos/seed/family5/300/450",
  },

  // Fantasy
  {
    id: 41,
    name: "Dragon Kingdom",
    genre_id: 9,
    image_url: "https://picsum.photos/seed/fantasy1/300/450",
  },
  {
    id: 42,
    name: "Magic Portal",
    genre_id: 9,
    image_url: "https://picsum.photos/seed/fantasy2/300/450",
  },
  {
    id: 43,
    name: "The Crystal Sword",
    genre_id: 9,
    image_url: "https://picsum.photos/seed/fantasy3/300/450",
  },
  {
    id: 44,
    name: "Wizards Rise",
    genre_id: 9,
    image_url: "https://picsum.photos/seed/fantasy4/300/450",
  },
  {
    id: 45,
    name: "Legend of Eloria",
    genre_id: 9,
    image_url: "https://picsum.photos/seed/fantasy5/300/450",
  },

  // History
  {
    id: 46,
    name: "Empire Rise",
    genre_id: 10,
    image_url: "https://picsum.photos/seed/history1/300/450",
  },
  {
    id: 47,
    name: "Ancient Warriors",
    genre_id: 10,
    image_url: "https://picsum.photos/seed/history2/300/450",
  },
  {
    id: 48,
    name: "Kingdom Legacy",
    genre_id: 10,
    image_url: "https://picsum.photos/seed/history3/300/450",
  },
  {
    id: 49,
    name: "The Great Dynasty",
    genre_id: 10,
    image_url: "https://picsum.photos/seed/history4/300/450",
  },
  {
    id: 50,
    name: "War of Crowns",
    genre_id: 10,
    image_url: "https://picsum.photos/seed/history5/300/450",
  },

  // Horror
  {
    id: 51,
    name: "Haunted House",
    genre_id: 11,
    image_url: "https://picsum.photos/seed/horror1/300/450",
  },
  {
    id: 52,
    name: "Night Terror",
    genre_id: 11,
    image_url: "https://picsum.photos/seed/horror2/300/450",
  },
  {
    id: 53,
    name: "The Dark Woods",
    genre_id: 11,
    image_url: "https://picsum.photos/seed/horror3/300/450",
  },
  {
    id: 54,
    name: "Ghostly Shadows",
    genre_id: 11,
    image_url: "https://picsum.photos/seed/horror4/300/450",
  },
  {
    id: 55,
    name: "Last Scream",
    genre_id: 11,
    image_url: "https://picsum.photos/seed/horror5/300/450",
  },

  // Music
  {
    id: 56,
    name: "Rhythm of Life",
    genre_id: 12,
    image_url: "https://picsum.photos/seed/music1/300/450",
  },
  {
    id: 57,
    name: "The Rising Band",
    genre_id: 12,
    image_url: "https://picsum.photos/seed/music2/300/450",
  },
  {
    id: 58,
    name: "Street Melody",
    genre_id: 12,
    image_url: "https://picsum.photos/seed/music3/300/450",
  },
  {
    id: 59,
    name: "Song of Dreams",
    genre_id: 12,
    image_url: "https://picsum.photos/seed/music4/300/450",
  },
  {
    id: 60,
    name: "Golden Notes",
    genre_id: 12,
    image_url: "https://picsum.photos/seed/music5/300/450",
  },

  // Mystery
  {
    id: 61,
    name: "Hidden Truth",
    genre_id: 13,
    image_url: "https://picsum.photos/seed/mystery1/300/450",
  },
  {
    id: 62,
    name: "The Missing Key",
    genre_id: 13,
    image_url: "https://picsum.photos/seed/mystery2/300/450",
  },
  {
    id: 63,
    name: "Secret Mansion",
    genre_id: 13,
    image_url: "https://picsum.photos/seed/mystery3/300/450",
  },
  {
    id: 64,
    name: "Unknown Caller",
    genre_id: 13,
    image_url: "https://picsum.photos/seed/mystery4/300/450",
  },
  {
    id: 65,
    name: "Midnight Puzzle",
    genre_id: 13,
    image_url: "https://picsum.photos/seed/mystery5/300/450",
  },

  // Romance
  {
    id: 66,
    name: "Love in Paris",
    genre_id: 14,
    image_url: "https://picsum.photos/seed/romance1/300/450",
  },
  {
    id: 67,
    name: "Forever Us",
    genre_id: 14,
    image_url: "https://picsum.photos/seed/romance2/300/450",
  },
  {
    id: 68,
    name: "Heartbeats",
    genre_id: 14,
    image_url: "https://picsum.photos/seed/romance3/300/450",
  },
  {
    id: 69,
    name: "Sweet Promise",
    genre_id: 14,
    image_url: "https://picsum.photos/seed/romance4/300/450",
  },
  {
    id: 70,
    name: "Summer Love",
    genre_id: 14,
    image_url: "https://picsum.photos/seed/romance5/300/450",
  },

  // Science Fiction
  {
    id: 71,
    name: "Galaxy War",
    genre_id: 15,
    image_url: "https://picsum.photos/seed/scifi1/300/450",
  },
  {
    id: 72,
    name: "Future City",
    genre_id: 15,
    image_url: "https://picsum.photos/seed/scifi2/300/450",
  },
  {
    id: 73,
    name: "AI Rebellion",
    genre_id: 15,
    image_url: "https://picsum.photos/seed/scifi3/300/450",
  },
  {
    id: 74,
    name: "Alien Arrival",
    genre_id: 15,
    image_url: "https://picsum.photos/seed/scifi4/300/450",
  },
  {
    id: 75,
    name: "Quantum Escape",
    genre_id: 15,
    image_url: "https://picsum.photos/seed/scifi5/300/450",
  },

  // TV Movie
  {
    id: 76,
    name: "Holiday Miracle",
    genre_id: 16,
    image_url: "https://picsum.photos/seed/tv1/300/450",
  },
  {
    id: 77,
    name: "City Romance",
    genre_id: 16,
    image_url: "https://picsum.photos/seed/tv2/300/450",
  },
  {
    id: 78,
    name: "Unexpected Guest",
    genre_id: 16,
    image_url: "https://picsum.photos/seed/tv3/300/450",
  },
  {
    id: 79,
    name: "The Reunion",
    genre_id: 16,
    image_url: "https://picsum.photos/seed/tv4/300/450",
  },
  {
    id: 80,
    name: "Winter Wish",
    genre_id: 16,
    image_url: "https://picsum.photos/seed/tv5/300/450",
  },

  // Thriller
  {
    id: 81,
    name: "Deadly Chase",
    genre_id: 17,
    image_url: "https://picsum.photos/seed/thriller1/300/450",
  },
  {
    id: 82,
    name: "Final Target",
    genre_id: 17,
    image_url: "https://picsum.photos/seed/thriller2/300/450",
  },
  {
    id: 83,
    name: "Secret Agent",
    genre_id: 17,
    image_url: "https://picsum.photos/seed/thriller3/300/450",
  },
  {
    id: 84,
    name: "Hidden Enemy",
    genre_id: 17,
    image_url: "https://picsum.photos/seed/thriller4/300/450",
  },
  {
    id: 85,
    name: "The Last Code",
    genre_id: 17,
    image_url: "https://picsum.photos/seed/thriller5/300/450",
  },

  // War
  {
    id: 86,
    name: "Battlefield 1944",
    genre_id: 18,
    image_url: "https://picsum.photos/seed/war1/300/450",
  },
  {
    id: 87,
    name: "Soldiers of Honor",
    genre_id: 18,
    image_url: "https://picsum.photos/seed/war2/300/450",
  },
  {
    id: 88,
    name: "Frontline Heroes",
    genre_id: 18,
    image_url: "https://picsum.photos/seed/war3/300/450",
  },
  {
    id: 89,
    name: "The Last Battalion",
    genre_id: 18,
    image_url: "https://picsum.photos/seed/war4/300/450",
  },
  {
    id: 90,
    name: "Victory Dawn",
    genre_id: 18,
    image_url: "https://picsum.photos/seed/war5/300/450",
  },

  // Western
  {
    id: 91,
    name: "Wild West Duel",
    genre_id: 19,
    image_url: "https://picsum.photos/seed/western1/300/450",
  },
  {
    id: 92,
    name: "Cowboy Justice",
    genre_id: 19,
    image_url: "https://picsum.photos/seed/western2/300/450",
  },
  {
    id: 93,
    name: "Dusty Trails",
    genre_id: 19,
    image_url: "https://picsum.photos/seed/western3/300/450",
  },
  {
    id: 94,
    name: "The Lone Rider",
    genre_id: 19,
    image_url: "https://picsum.photos/seed/western4/300/450",
  },
  {
    id: 95,
    name: "Sunset Outlaws",
    genre_id: 19,
    image_url: "https://picsum.photos/seed/western5/300/450",
  },
];

export default {
  genre,
  movie_with_genre_id,
};
