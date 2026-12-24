/**
 * Central Configuration for The World of Jeshwanthi 👑💖
 * 
 * Contains all real photograph integrations, personal highlights,
 * family profiles, friendship scrapbooks, and memories.
 */

// 1. Central Image Collection Schema (Original supplied URLs & metadata)
export const jeshwanthiImages = {
  portraits: [
    "https://kommodo.ai/i/olbwoHtuPT5XspC09V6C", // Image 1: Gentle shy smile in lavender lehenga
    "https://kommodo.ai/i/TTaCsWmJ2b3omprLMrvE", // Image 2: Radiant front-facing royal princess smile (Hero)
    "https://kommodo.ai/i/LnMbJZaDouMAEZe0iFJS", // Image 3: Traditional maroon silk saree with golden embroidery
    "https://kommodo.ai/i/XsMzKNADvRn3evAyv9zs", // Image 4: Retro 80s vintage denim with boombox (Cute but Strong)
    "https://kommodo.ai/i/8zPxioY6ve0qnFaT6aJN", // Image 5: Golden hour sunlight in maroon saree with dimpled smile
    "https://kommodo.ai/i/WrGjweOPpzxH5fkwPM7C"  // Image 6: Standing celebration pose in shimmering lavender gown
  ],
  family: [
    {
      name: "Shanker",
      relationship: "Father",
      image: "https://kommodo.ai/i/22loTb6zD2iG5LQeCT1g",
      localImage: "/images/family/shanker.jpg"
    },
    {
      name: "Sridevi",
      relationship: "Mother",
      image: "https://kommodo.ai/i/w0OQxP5tuEeB5O451hW6",
      localImage: "/images/family/sridevi.jpg"
    },
    {
      name: "Deekshitha",
      relationship: "Sister",
      image: "https://kommodo.ai/i/m38VBAzQsnrMzFxibxdt",
      localImage: "/images/family/deekshitha.jpg"
    },
    {
      name: "Jeshwanth",
      relationship: "Brother",
      image: "https://kommodo.ai/i/xfdDqugRj6bfgOC5HaED",
      localImage: "/images/family/jeshwanth.jpg"
    }
  ],
  friends: [
    {
      name: "Rachana",
      relationship: "Best Friend",
      image: "https://kommodo.ai/i/abnZIVqVaZRpfyJ6TQgu",
      localImage: "/images/friends/rachana.jpg"
    },
    {
      name: "Arpitha",
      relationship: "Best Friend",
      image: "https://kommodo.ai/i/jBiESfcniI2KNlFkzd5p",
      localImage: "/images/friends/arpitha.jpg"
    },
    {
      name: "Sathwika",
      relationship: "Best Friend",
      image: null,
      localImage: null
    },
    {
      name: "Ashwitha",
      relationship: "Best Friend",
      image: null,
      localImage: null
    }
  ],
  favorites: {
    rcb: {
      name: "A True RCB Girl",
      image: "https://kommodo.ai/i/REnJHRF1qHkPrDp87OTA",
      localImage: "/images/memories/rcb-girl.jpg",
      caption: "Forever an RCB Girl ❤️🏏"
    },
    virat: {
      name: "Virat Kohli Fan Corner",
      image: "https://kommodo.ai/i/da9enTPflkTe4lnRqmln",
      localImage: "/images/memories/virat-king.jpg",
      caption: "King Kohli — Forever the King 👑❤️"
    },
    biryani: {
      name: "Biryani First",
      image: "https://kommodo.ai/i/OoDxGtOqB7rrjKqNTraX",
      localImage: "/images/memories/biryani-feast.jpg",
      caption: "Biryani First, Everything Else Later! 🍗🍚"
    }
  },
  friendsCircle: {
    name: "The Circle of Best Friends",
    image: "https://kommodo.ai/i/ahzY4JogYvMeGyjsc01K",
    localImage: "/images/friends/best-friends-circle.jpg",
    caption: "Four Hearts, One Beautiful Friendship Circle 💖✨"
  }
};

export const jeshwanthiData = {
  // Personal Info
  name: "Jeshwanthi",
  nickname: "Princess",
  royalTitle: "Her Highness of Smiles 👑",
  
  // 3. Welcome / Hero Section
  hero: {
    badge: "A Little Surprise Made Especially For You ✨",
    title: "The World of Jeshwanthi",
    subtitle: "A Little World Filled With Love, Laughter, Dreams & Beautiful Memories",
    supportingText: "Some people make the world more beautiful simply by being themselves. This little world is dedicated to one such person.",
    ctaButton: "Enter Her World ✨",
    // Hero Portrait: Image 2 offers a stunning front-facing radiant royal smile.
    // Can easily be changed to "/images/jeshwanthi/jeshwanthi-1.jpg" or any other index.
    portraitImage: "/images/jeshwanthi/jeshwanthi-2.jpg",
    portraitOriginalUrl: "https://kommodo.ai/i/TTaCsWmJ2b3omprLMrvE",
    portraitAlt: "Portrait of Jeshwanthi smiling radiantly in royal lavender gown",
    tagline: "Kind Heart • Radiant Smile • Traditional Grace • True Royal Spirit"
  },

  // 5. About Jeshwanthi — Her Story
  about: {
    sectionTitle: "Meet Jeshwanthi",
    sectionHighlight: "A Princess With a Beautiful Heart 👑",
    introSummary: "Jeshwanthi is a beautiful girl with an even more beautiful heart and soul. She is a little princess who brings happiness and warmth to everyone around her. Her smile is lovely, her personality is special, and her traditional look adds a magical touch to her beauty. She is cute but strong, with her own dreams, opinions, and a personality that makes her truly unique.",
    
    // Featured photo showcase for "Meet Jeshwanthi" section
    featuredPortrait: {
      image: "/images/jeshwanthi/jeshwanthi-3.jpg",
      originalUrl: "https://kommodo.ai/i/LnMbJZaDouMAEZe0iFJS",
      title: "Timeless Grace & Pure Heart",
      caption: "A rare combination of gentle kindness, traditional charm, and a spirit full of light."
    },

    highlights: [
      {
        id: "soul",
        icon: "Sparkles",
        title: "A Beautiful Soul",
        tag: "Inner Light",
        description: "Her beauty begins from within. A rare, genuine warmth that touches every heart she meets, illuminating every room with pure kindness and authenticity."
      },
      {
        id: "smile",
        icon: "Heart",
        title: "A Smile Full of Magic",
        tag: "Pure Joy",
        description: "A smile so lovely and contagious, it turns gloomy days into sunshine. It holds an effortless charm that brightens everyone's mood in seconds."
      },
      {
        id: "daddy",
        icon: "Crown",
        title: "Daddy's Little Princess",
        tag: "Cherished Bond",
        description: "The treasure of her father's eyes. Guided by his enduring love, protection, and unconditional support, standing proud as his precious gem."
      },
      {
        id: "traditional",
        icon: "Flower2",
        title: "Traditional Elegance",
        tag: "Timeless Grace",
        description: "Draped in graceful sarees and ethnic colours, she radiates an extraordinary timeless charm that captures the pure essence of Indian heritage."
      },
      {
        id: "strong",
        icon: "ShieldCheck",
        title: "Cute but Strong",
        tag: "Fierce Spirit",
        description: "Behind the sweet smile and gentle laughter lies a resilient spirit, a clear mind, independent thoughts, and unwavering inner courage."
      },
      {
        id: "love",
        icon: "Flame",
        title: "A Heart That Loves Deeply",
        tag: "Genuine Empathy",
        description: "She treasures meaningful relationships over everything. Her loyalty, care, and affectionate nature make her a true blessing in the lives of her loved ones."
      },
      {
        id: "dreams",
        icon: "Compass",
        title: "Dreams & Ambitions",
        tag: "Inspiring Path",
        description: "With eyes full of wonder and a soul full of purpose, she steps forward towards her dreams with quiet grace, confidence, and determination."
      },
      {
        id: "best",
        icon: "Gem",
        title: "Deserves The Very Best",
        tag: "Priceless Worth",
        description: "A queen by nature who deserves the truest love, deepest respect, endless laughter, and people who truly value every shade of who she is."
      }
    ]
  },

  // 6. Her Family — The People Closest to Her Heart
  family: {
    sectionTitle: "Her First Home, Her Forever Love ❤️",
    subtitle: "Some bonds are written in the heart and treasured for a lifetime.",
    quote: "Family is where life begins and love never ends.",
    members: [
      {
        id: "father",
        name: "Shanker",
        relation: "Father",
        theme: "Daddy's Little Princess ❤️",
        caption: "Daddy's Little Princess ❤️ Celebrate the special father-daughter bond and the endless love, comfort, and warmth associated with it. A pillar of strength and endless blessings.",
        image: "/images/family/shanker.jpg",
        originalUrl: "https://kommodo.ai/i/22loTb6zD2iG5LQeCT1g",
        accentColor: "#E97777"
      },
      {
        id: "mother",
        name: "Sridevi",
        relation: "Mother",
        theme: "A Mother's Love, A Lifetime of Blessings 🌷",
        caption: "A Mother's Love, A Lifetime of Blessings 🌷 Celebrate maternal love, boundless care, gentle encouragement, and sweetest affection. The guiding light and prayers behind her joyful smile.",
        image: "/images/family/sridevi.jpg",
        originalUrl: "https://kommodo.ai/i/w0OQxP5tuEeB5O451hW6",
        accentColor: "#C084FC"
      },
      {
        id: "sister",
        name: "Deekshitha",
        relation: "Sister",
        theme: "A Bond Filled With Love and Beautiful Memories 💖",
        caption: "A Bond Filled With Love and Beautiful Memories 💖 Celebrate sisterhood, shared secrets, bursts of laughter, affectionate whispers, and lifelong companionship that nothing can ever replace.",
        image: "/images/family/deekshitha.jpg",
        originalUrl: "https://kommodo.ai/i/m38VBAzQsnrMzFxibxdt",
        accentColor: "#F472B6"
      },
      {
        id: "brother",
        name: "Jeshwanth",
        relation: "Brother",
        theme: "A Bond of Care, Laughter and Togetherness 💙",
        caption: "A Bond of Care, Laughter and Togetherness 💙 Celebrate sibling affection, playful banter, caring camaraderie, and the proud comfort of always having each other's back through thick and thin.",
        image: "/images/family/jeshwanth.jpg",
        originalUrl: "https://kommodo.ai/i/xfdDqugRj6bfgOC5HaED",
        accentColor: "#38BDF8"
      }
    ],
    groupPhoto: {
      image: "/images/jeshwanthi/jeshwanthi-2.jpg",
      title: "The Heartbeat of Home",
      caption: "Surrounded by the warmth, guidance, and prayers of those who love her beyond words."
    }
  },

  // 7. A Special Person in Her Life
  specialPerson: {
    name: "Rajesh Annaya",
    summary: "Rajesh Annaya has held a special place in Jeshwanthi’s life since childhood. No one holds a place equal to his. Among all the people close to her, he comes first. His bond with her is one of a kind, and no one else comes before him.",
    image: "https://plain-apac-prod-public.komododecks.com/202612/24/KJntp4qGC1uQCsxiTGFT/image.jpg",
    originalUrl: "https://kommodo.ai/i/KJntp4qGC1uQCsxiTGFT"
  },

  // 8. Her Four Best Friends 🫂
  friends: {
    sectionTitle: "Four Beautiful Souls, Countless Beautiful Memories",
    subtitle: "Some friendships turn ordinary moments into memories we keep forever.",
    friendsList: [
      {
        id: "rachana",
        name: "Rachana",
        role: "Best Friend",
        relation: "Best Friend",
        caption: "Some Friendships Make Ordinary Moments Extraordinary 💖",
        memoryNote: "Late-night chats, shared giggles, and that comforting feeling of knowing someone always understands you without words.",
        image: "/images/friends/rachana.jpg",
        originalUrl: "https://kommodo.ai/i/abnZIVqVaZRpfyJ6TQgu",
        badge: "Pure Sunshine 💖"
      },
      {
        id: "arpitha",
        name: "Arpitha",
        role: "Best Friend",
        relation: "Best Friend",
        caption: "A Special Friend and a Beautiful Part of Her Story 💗",
        memoryNote: "From candid jokes to heartfelt listening sessions, creating chapters of warmth that time can never fade away.",
        image: "/images/friends/arpitha.jpg",
        originalUrl: "https://kommodo.ai/i/jBiESfcniI2KNlFkzd5p",
        badge: "Forever Cherished 💗"
      },
      {
        id: "sathwika",
        name: "Sathwika",
        role: "Best Friend",
        relation: "Best Friend",
        caption: "Friendship becomes beautiful when little moments turn into lasting memories.",
        memoryNote: "Every snapshot, every adventure, every small coffee or ice cream run turned into golden keepsakes for life.",
        image: "https://plain-apac-prod-public.komododecks.com/202612/24/A3rjUqPnOnXefP3T73go/image.jpg",
        originalUrl: "https://kommodo.ai/i/A3rjUqPnOnXefP3T73go",
        badge: "Golden Heart 💛"
      },
      {
        id: "ashwitha",
        name: "Ashwitha",
        role: "Best Friend",
        relation: "Best Friend",
        caption: "Another precious part of a friendship story filled with smiles and togetherness.",
        memoryNote: "Adding vibrancy, spontaneous fun, and an infectious sweet spirit to the entire squad's sweetest stories.",
        image: null, // Keep placeholder until photo is provided; easy to add URL or path anytime
        originalUrl: null,
        badge: "Sweet Energy ✨"
      }
    ],
    groupPhoto: {
      image: "/images/friends/best-friends-circle.jpg",
      originalUrl: "https://kommodo.ai/i/ahzY4JogYvMeGyjsc01K",
      title: "The Circle of Best Friends",
      caption: "Four Hearts, One Beautiful Friendship Circle 💖✨",
      description: "A precious childhood photograph preserving the innocent smiles and golden friendship of Arpitha, Rachana, Sathwika, and Ashwitha."
    }
  },

  // 9. Her Traditional Beauty 🌸
  traditional: {
    sectionTitle: "Elegance Woven in Tradition",
    subtitle: "Every traditional look carries its own charm, and every photograph preserves a little moment of beauty.",
    quote: "In sarees and festive silks, she doesn't just wear culture — she brings it to life with radiant royalty.",
    categories: [
      {
        id: "saree",
        title: "Crimson Silk Saree",
        description: "Six yards of unmatched grace, intricate golden borders, and timeless festival dignity.",
        image: "/images/jeshwanthi/jeshwanthi-3.jpg",
        originalUrl: "https://kommodo.ai/i/LnMbJZaDouMAEZe0iFJS",
        badge: "Six Yards of Grace"
      },
      {
        id: "sunlit-saree",
        title: "Sunlit Saree Radiance",
        description: "Basking in the golden sunlight with sweet dimples, delicate sheer drape, and natural beauty.",
        image: "/images/jeshwanthi/jeshwanthi-5.jpg",
        originalUrl: "https://kommodo.ai/i/8zPxioY6ve0qnFaT6aJN",
        badge: "Golden Radiance"
      },
      {
        id: "royal-gown",
        title: "Lavender Royal Attire",
        description: "Sparkling crystal embellishments, gentle drapes, and the regal poise of a true princess.",
        image: "/images/jeshwanthi/jeshwanthi-2.jpg",
        originalUrl: "https://kommodo.ai/i/TTaCsWmJ2b3omprLMrvE",
        badge: "Princess Sparkle"
      },
      {
        id: "festive-grace",
        title: "Festive Shimmer Look",
        description: "Delicate lavender lehenga, sweet candid smile, and the joyous spirit of special celebrations.",
        image: "/images/jeshwanthi/jeshwanthi-1.jpg",
        originalUrl: "https://kommodo.ai/i/olbwoHtuPT5XspC09V6C",
        badge: "Festive Blossom"
      }
    ]
  },

  // 10. Her Favourites — RCB, Virat Kohli and Biryani ❤️🏏🍗
  favorites: {
    sectionTitle: "The Little Things That Make Her World Special",
    subtitle: "Passion for the pitch, love for the legend, and the ultimate comfort of a piping hot biryani!",
    
    rcb: {
      badge: "Passionate Supporter 🏏",
      title: "A True RCB Girl",
      tagline: "Ee Sala Cup Namde Spirit!",
      caption: "Forever an RCB Girl ❤️🏏",
      description: "Match days are not just ordinary games for Jeshwanthi — they are filled with high octane excitement, racing heartbeats, loud cheers, and unwavering loyalty through every single over. Red and gold run deep in her veins!",
      buttonText: "RCB Forever ❤️",
      image: "/images/memories/rcb-girl.jpg",
      originalUrl: "https://kommodo.ai/i/REnJHRF1qHkPrDp87OTA"
    },

    virat: {
      badge: "The King 👑",
      title: "Virat Kohli Fan Corner",
      tagline: "Inspiration On & Off The Pitch",
      caption: "King Kohli — Forever the King 👑❤️",
      description: "Passion, confidence, determination, and a love for the game — qualities that make a cricket hero unforgettable. A role model of relentless grit, unmatched fitness, and legendary focus that inspires her deeply.",
      buttonText: "Hail The King 18 🏏",
      image: "/images/memories/virat-king.jpg",
      originalUrl: "https://kommodo.ai/i/da9enTPflkTe4lnRqmln"
    },

    biryani: {
      badge: "Food of the Soul 🍗",
      title: "Biryani First",
      tagline: "The Royal Comfort Feast",
      caption: "Biryani First, Everything Else Later! 🍗🍚",
      description: "When the fragrant aroma of spiced basmati rice, tender succulent chicken, and fried onions fills the air, everything else can wait. A plate of authentic chicken biryani is guaranteed to brighten any mood instantly!",
      buttonText: "Send Her Some Biryani Love 🍚",
      image: "/images/memories/biryani-feast.jpg",
      originalUrl: "https://kommodo.ai/i/OoDxGtOqB7rrjKqNTraX"
    }
  },

  // 11. Her Personality & Princess Moments 👑
  personality: {
    sectionTitle: "Why Jeshwanthi Is One of a Kind",
    subtitle: "Tap any royal jewel to reveal why her personality shines so brilliantly.",
    traits: [
      {
        id: "soul",
        title: "Beautiful Soul",
        emoji: "✨",
        summary: "She carries a lightness of spirit that leaves an indelible impression on everyone she talks to.",
        category: "Character"
      },
      {
        id: "kind",
        title: "Kind Heart",
        emoji: "💖",
        summary: "Always considerate, attentive to others' feelings, and ready to lend a loving ear or a helping hand.",
        category: "Empathy"
      },
      {
        id: "daddy",
        title: "Daddy's Little Princess",
        emoji: "👑",
        summary: "Cherishing her roots and standing tall with the blessing and loving pride of her father Shanker.",
        category: "Family"
      },
      {
        id: "traditional",
        title: "Traditional Beauty",
        emoji: "🌸",
        summary: "Her traditional attire isn't just clothing; it's a breathtaking reflection of timeless culture and elegance.",
        category: "Grace"
      },
      {
        id: "rcb",
        title: "RCB Enthusiast",
        emoji: "🏏",
        summary: "Passionate, enthusiastic, and ready to cheer her heart out whenever the red-and-gold brigade takes the field.",
        category: "Passion"
      },
      {
        id: "virat",
        title: "Virat Kohli Fan",
        emoji: "🦁",
        summary: "Admiring the discipline, fire, and never-say-die attitude of King Kohli.",
        category: "Inspiration"
      },
      {
        id: "biryani",
        title: "Biryani Lover",
        emoji: "🍗",
        summary: "Because happiness is a plate of flavourful chicken biryani shared with hearty smiles and loved ones.",
        category: "Foodie"
      },
      {
        id: "strong",
        title: "Cute but Strong",
        emoji: "💪",
        summary: "Gentle manners paired with an iron will — she stands up for her values with poise and conviction.",
        category: "Strength"
      },
      {
        id: "dreams",
        title: "A Girl With Dreams",
        emoji: "🌟",
        summary: "Ambitions that reach high into the sky, backed by genuine effort, patience, and a positive mindset.",
        category: "Ambition"
      },
      {
        id: "unforgettable",
        title: "Simple Yet Unforgettable",
        emoji: "🦋",
        summary: "Zero pretence, pure genuineness. The kind of person who remains vividly special in people's hearts.",
        category: "Aura"
      },
      {
        id: "princess",
        title: "A Princess Who Deserves The Best",
        emoji: "👑",
        summary: "Deserving of all the stars in the night sky, pure friendships, loyal company, and unlimited happiness.",
        category: "Destiny"
      }
    ]
  },

  // 8. Photo Gallery — Little Moments, Forever Memories 📸
  gallery: {
    sectionTitle: "Little Moments, Forever Memories",
    subtitle: "A digital scrapbook of milestones, candid smiles, family gatherings, and joyful adventures.",
    categories: [
      "All Photos",
      "Jeshwanthi",
      "Family",
      "Best Friends",
      "Special Moments",
      "Traditional Looks"
    ],
    items: [
      // 1. Jeshwanthi Portrait 1
      {
        id: 1,
        title: "A Moment of Gentle Grace",
        category: "Jeshwanthi",
        caption: "A candid moment of gentle charm, draped in lavender sparkles and pure radiance.",
        image: "/images/jeshwanthi/jeshwanthi-1.jpg",
        originalUrl: "https://kommodo.ai/i/olbwoHtuPT5XspC09V6C",
        date: "Princess Keepsake",
        tag: "Sweet Shyness"
      },
      // 2. Jeshwanthi Portrait 2 (Main Welcome Portrait)
      {
        id: 2,
        title: "Her Highness of Smiles",
        category: "Jeshwanthi",
        caption: "A smile so lovely and contagious, it turns ordinary days into magical celebrations.",
        image: "/images/jeshwanthi/jeshwanthi-2.jpg",
        originalUrl: "https://kommodo.ai/i/TTaCsWmJ2b3omprLMrvE",
        date: "Royal Portrait",
        tag: "Radiant Joy"
      },
      // 3. Jeshwanthi Portrait 3 (Traditional Silk Saree)
      {
        id: 3,
        title: "Six Yards of Timeless Royalty",
        category: "Jeshwanthi",
        caption: "Draped in an exquisite maroon silk saree woven with golden poise, sitting gracefully amidst festive diyas.",
        image: "/images/jeshwanthi/jeshwanthi-3.jpg",
        originalUrl: "https://kommodo.ai/i/LnMbJZaDouMAEZe0iFJS",
        date: "Traditional Charm",
        tag: "Saree Elegance"
      },
      // 4. Jeshwanthi Portrait 4 (Retro 80s Denim)
      {
        id: 4,
        title: "Retro Royalty — Cute but Strong",
        category: "Jeshwanthi",
        caption: "Vintage denim vibes, cassette boombox, and that effortless, confident spark that makes her truly one of a kind.",
        image: "/images/jeshwanthi/jeshwanthi-4.jpg",
        originalUrl: "https://kommodo.ai/i/XsMzKNADvRn3evAyv9zs",
        date: "Vintage Keepsake",
        tag: "Retro Vibe"
      },
      // 5. Jeshwanthi Portrait 5 (Golden Hour Sunlit)
      {
        id: 5,
        title: "Golden Hour Glow",
        category: "Jeshwanthi",
        caption: "Basking in the warm afternoon sun with sweet dimples, a sheer maroon saree, and natural radiance.",
        image: "/images/jeshwanthi/jeshwanthi-5.jpg",
        originalUrl: "https://kommodo.ai/i/8zPxioY6ve0qnFaT6aJN",
        date: "Sunlit Memories",
        tag: "Sunlit Charm"
      },
      // 6. Jeshwanthi Portrait 6 (Celebration Nights)
      {
        id: 6,
        title: "Celebration Nights",
        category: "Jeshwanthi",
        caption: "Dressed in shimmering purple, celebrating life's joyous moments with pure warmth and poise.",
        image: "/images/jeshwanthi/jeshwanthi-6.jpg",
        originalUrl: "https://kommodo.ai/i/WrGjweOPpzxH5fkwPM7C",
        date: "Festive Vibes",
        tag: "Festive Sparkle"
      },

      // Family Members
      {
        id: 7,
        title: "Daddy's Little Princess",
        category: "Family",
        caption: "Daddy Shanker — the proud pillar of strength, endless guidance, and protective love for his cherished daughter.",
        image: "/images/family/shanker.jpg",
        originalUrl: "https://kommodo.ai/i/22loTb6zD2iG5LQeCT1g",
        date: "Father & Daughter",
        tag: "Daddy's Pride"
      },
      {
        id: 8,
        title: "A Mother's Love & Blessings",
        category: "Family",
        caption: "Dearest mother Sridevi — the endless fountain of prayer, grace, and purest unconditional tenderness.",
        image: "/images/family/sridevi.jpg",
        originalUrl: "https://kommodo.ai/i/w0OQxP5tuEeB5O451hW6",
        date: "Mother & Daughter",
        tag: "Mother's Grace"
      },
      {
        id: 9,
        title: "Sisterly Whispers & Laughter",
        category: "Family",
        caption: "Deekshitha & Jeshwanthi — shared secrets, burst of laughter, and a sisterly bond that nothing can ever replace.",
        image: "/images/family/deekshitha.jpg",
        originalUrl: "https://kommodo.ai/i/m38VBAzQsnrMzFxibxdt",
        date: "Sisterhood",
        tag: "Sweet Sister"
      },
      {
        id: 10,
        title: "Sibling Camaraderie & Care",
        category: "Family",
        caption: "Brother Jeshwanth — protector, partner in laughter, and a bond that stands strong through everything.",
        image: "/images/family/jeshwanth.jpg",
        originalUrl: "https://kommodo.ai/i/xfdDqugRj6bfgOC5HaED",
        date: "Sibling Love",
        tag: "Brother Bond"
      },

      // Best Friends
      {
        id: 11,
        title: "Extraordinary Moments with Rachana",
        category: "Best Friends",
        caption: "Some friendships make ordinary moments extraordinary — late night laughs, deep comfort, and pure sunshine.",
        image: "/images/friends/rachana.jpg",
        originalUrl: "https://kommodo.ai/i/abnZIVqVaZRpfyJ6TQgu",
        date: "Friendship Days",
        tag: "BFF Rachana"
      },
      {
        id: 12,
        title: "A Beautiful Part of Her Story with Arpitha",
        category: "Best Friends",
        caption: "A special friend and a beautiful part of Jeshwanthi's story — candid jokes and heartfelt chapters to keep forever.",
        image: "/images/friends/arpitha.jpg",
        originalUrl: "https://kommodo.ai/i/jBiESfcniI2KNlFkzd5p",
        date: "Forever Friends",
        tag: "BFF Arpitha"
      },

      // Traditional Looks in Gallery
      {
        id: 13,
        title: "Maroon Silk Grandeur",
        category: "Traditional Looks",
        caption: "A majestic traditional silk saree look adorned with golden craftsmanship and festive glow.",
        image: "/images/jeshwanthi/jeshwanthi-3.jpg",
        originalUrl: "https://kommodo.ai/i/LnMbJZaDouMAEZe0iFJS",
        date: "Heritage Splendour",
        tag: "Silk Saree"
      },
      {
        id: 14,
        title: "Sunlit Ethnic Elegance",
        category: "Traditional Looks",
        caption: "A sheer ethnic saree bathed in sunlight, revealing natural beauty and timeless Indian charm.",
        image: "/images/jeshwanthi/jeshwanthi-5.jpg",
        originalUrl: "https://kommodo.ai/i/8zPxioY6ve0qnFaT6aJN",
        date: "Natural Charm",
        tag: "Ethnic Grace"
      },
      // New Special Moments & Friendship Additions
      {
        id: 15,
        title: "A True RCB Girl",
        category: "Special Moments",
        caption: "Forever an RCB Girl ❤️🏏 — Waving the red and gold flag with boundless pride, cheering for her favourite team.",
        image: "/images/memories/rcb-girl.jpg",
        originalUrl: "https://kommodo.ai/i/REnJHRF1qHkPrDp87OTA",
        date: "Matchday Passion",
        tag: "RCB Girl"
      },
      {
        id: 16,
        title: "Virat Kohli Fan Corner",
        category: "Special Moments",
        caption: "King Kohli — Forever the King 👑❤️ — A magical stadium encounter receiving King Kohli's autograph.",
        image: "/images/memories/virat-king.jpg",
        originalUrl: "https://kommodo.ai/i/da9enTPflkTe4lnRqmln",
        date: "King 18 Tribute",
        tag: "Virat Fan Corner"
      },
      {
        id: 17,
        title: "Biryani First",
        category: "Special Moments",
        caption: "Biryani First, Everything Else Later! 🍗🍚 — The sheer joy of a piping-hot, aromatic plate of biryani.",
        image: "/images/memories/biryani-feast.jpg",
        originalUrl: "https://kommodo.ai/i/OoDxGtOqB7rrjKqNTraX",
        date: "Soul Food",
        tag: "Biryani Love"
      },
      {
        id: 18,
        title: "The Circle of Best Friends",
        category: "Best Friends",
        caption: "Four Hearts, One Beautiful Friendship Circle 💖✨ — An unforgettable keepsake celebrating the bond with Arpitha, Rachana, Sathwika, and Ashwitha.",
        image: "/images/friends/best-friends-circle.jpg",
        originalUrl: "https://kommodo.ai/i/ahzY4JogYvMeGyjsc01K",
        date: "Childhood Bond",
        tag: "Best Friends Circle"
      }
    ]
  },

  // 12. A Special Letter for Jeshwanthi 💌
  letter: {
    heading: "A Little Letter, Just for You",
    subtitle: "A heartfelt message written with love, warmth, and the highest admiration",
    content: [
      "Dear Jeshwanthi,",
      "Some people make the world feel a little brighter just by being themselves, and you are one of those people.",
      "You have a beautiful place in the hearts of the people who care about you. Your smile, your kindness, your love for your family, your beautiful traditional looks, your excitement for RCB, and your love for biryani are all little things that make your world uniquely yours.",
      "Your family has a special place in your story, and your friendship with Rachana, Arpitha, Sathwika, and Ashwitha adds another beautiful chapter.",
      "I hope you always remember that you deserve happiness, respect, genuine love, and people who appreciate the person you are.",
      "May your dreams grow bigger, your smile remain bright, your favourite moments become beautiful memories, and your life be filled with reasons to smile.",
      "This little website is a reminder that you are special, that your story matters, and that the people who care about you have many reasons to celebrate you.",
      "Keep being yourself. Keep smiling. Keep dreaming."
    ],
    closing: "With lots of love and warm wishes,",
    sender: "Someone who wanted to make you smile ❤️"
  },

  // 13. Secret Surprise Interaction 🎁
  surprise: {
    heading: "One Last Little Surprise...",
    subtitle: "A little treasure waiting just beneath the envelope flap",
    envelopeButton: "Open Your Little Surprise 💌",
    messageGreeting: "Hey Jeshwanthi! 💖",
    messageParagraphs: [
      "If you're reading this, you've reached the little surprise created especially for you.",
      "I hope this website reminds you of the beautiful things that make you who you are: your family, your friendships, your favourite things, your smile, your dreams, and all the memories waiting to be made.",
      "Never forget that you deserve happiness, kindness, respect, and countless beautiful moments.",
      "Keep shining in your own way, Princess. 👑🌸",
      "May your world always have a little more love, a little more laughter, and a lot more biryani! 🍗❤️"
    ],
    buttonMakeHeartsFly: "Make the Hearts Fly 💕"
  },

  // Footer & Credits
  footer: {
    dedication: "Crafted with immense love, joy & admiration for Jeshwanthi 👑",
    copyrightYear: "2026",
    shareMessage: "Share The World of Jeshwanthi"
  }
};
