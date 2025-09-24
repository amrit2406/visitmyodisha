// src/data/Tour.js

export const tours = [
  {
    id: "tour-1",
    image: "/images/paris.jpg",
    location: "Paris, France",
    title: "City of Lights Tour",
    description: "Experience the magic of Paris with our guided tour through its most iconic landmarks and hidden gems.",
    rating: 4.8,
    duration: "3 days",
    groupSize: "12 people",
    details: "Paris, the capital of France, is a major European city and a global center for art, fashion, gastronomy and culture. The city is renowned for its cafe culture, and the architectural beauty of its wide boulevards and the River Seine. Paris is also famous for its landmarks such as the Eiffel Tower, the Louvre Museum, Notre-Dame Cathedral, and the Arc de Triomphe. The city's artistic and intellectual life has flourished for centuries, making it a hub for artists, writers, and thinkers from around the world. Today, Paris remains one of the world's leading tourist destinations, attracting millions of visitors each year who come to experience its unique blend of history, culture, and romance."
  },
  {
    id: "tour-2",
    image: "/images/kyoto.jpg",
    location: "Kyoto, Japan",
    title: "Ancient Capitals Journey",
    description: "Discover the cultural heart of Japan through its temples, gardens, and traditional arts.",
    rating: 4.9,
    duration: "5 days",
    groupSize: "8 people",
    about: "Kyoto, once the capital of Japan, is a city of breathtaking beauty and cultural significance. Our Ancient Capitals Journey takes you through the most important temples, traditional gardens, and historic districts. Experience the serenity of Zen gardens, the elegance of geisha culture in Gion, and the splendor of golden pavilions.",
    highlights: [
      "Expert local guide with deep cultural knowledge",
      "Small group size for intimate experiences",
      "Traditional tea ceremony experience",
      "Private visit to a Zen garden",
      "Geisha district exploration",
      "Bamboo forest walk in Arashiyama"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kyoto",
        description: "Arrive at Kansai International Airport and transfer to your ryokan (traditional inn). Evening orientation walk in Gion district, Kyoto's famous geisha area."
      },
      {
        day: 2,
        title: "Eastern Kyoto Temples",
        description: "Morning visit to Kiyomizu-dera Temple with panoramic city views. Afternoon exploration of Sannenzaka and Ninenzaka preserved streets. Evening at leisure."
      },
      {
        day: 3,
        title: "Golden Pavilion and Zen Gardens",
        description: "Visit Kinkaku-ji (Golden Pavilion) and Ryoan-ji Temple with its famous rock garden. Afternoon traditional tea ceremony experience. Evening free for personal exploration."
      },
      {
        day: 4,
        title: "Arashiyama Bamboo Forest",
        description: "Morning visit to Arashiyama's bamboo forest and Tenryu-ji Temple. Afternoon at the Monkey Park Iwatayama. Optional cooking class in the evening."
      },
      {
        day: 5,
        title: "Fushimi Inari and Departure",
        description: "Morning visit to Fushimi Inari Shrine with its thousands of torii gates. Afternoon at leisure for last-minute shopping. Transfer to airport for departure."
      }
    ],
    inclusions: [
      "Expert cultural guide",
      "4 nights in traditional ryokan",
      "Daily breakfast and 3 dinners",
      "All entrance fees as per itinerary",
      "Traditional tea ceremony",
      "Public transportation passes",
      "Airport transfers"
    ],
    exclusions: [
      "International airfare",
      "Travel insurance",
      "Lunches and additional meals",
      "Optional activities (cooking class)",
      "Personal expenses",
      "Tips and gratuities"
    ],
    additionalInfo: "This tour involves significant walking including temple steps and forest trails. Comfortable walking shoes are essential. Please respect local customs at religious sites. Modest attire is required at temples. Children under 12 not recommended due to walking requirements."
  },
  // Add more tours with similar structure...
];