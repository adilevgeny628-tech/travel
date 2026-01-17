
import { Province } from './types';

export const PROVINCES: Province[] = [
  {
    id: 'sichuan',
    name: 'Sichuan',
    bannerImage: 'https://images.unsplash.com/photo-1529927066849-79b791a69825?q=80&w=2000&auto=format&fit=crop',
    summary: 'The Sanctuary of Giant Pandas and the mystical landscapes of the West.',
    longDescription: 'Sichuan is the ultimate destination for wildlife lovers, being the heart of China\'s panda conservation efforts. While famous for its mouth-numbing spice, it is the gentle giants roaming the bamboo forests that capture the world\'s heart. From the research bases in Chengdu to the wild reserves in the Minshan mountains, Sichuan offers a unique glimpse into the life of the world\'s most beloved bear, set against a backdrop of ethereal valleys and ancient monasteries.',
    gallery: [
      'https://images.unsplash.com/photo-1622323719119-976451a56667?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529927066849-79b791a69825?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518413033454-1c471effbd93?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582191560942-0f81a742749d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=1200&auto=format&fit=crop'
    ],
    cities: [
      {
        id: 'chengdu',
        name: 'Chengdu',
        description: 'A city where modern life meets ancient traditions, famous for its relaxed tea culture and being the gateway to the pandas.',
        bestTime: 'March to June, September to November',
        essentials: ['Spicy food tolerance', 'Comfortable walking shoes', 'Power bank'],
        culturalTips: [
          'Respect the local slow-paced life.',
          'Bargaining is common in markets but not in malls.',
          'Tea houses are the social hubs.'
        ],
        attractions: [
          {
            id: 'panda-base',
            name: 'Giant Panda Research Base',
            description: 'Get up close with the world\'s most beloved bears in their natural habitat.',
            image: 'https://images.unsplash.com/photo-1606567595384-a094e1400400?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Zhuo Cheng'
          },
          {
            id: 'jiuzhaigou',
            name: 'Jiuzhaigou Valley',
            description: 'A fairyland of multi-level waterfalls and colorful lakes.',
            image: 'https://images.unsplash.com/photo-1650352523297-c81729b13997?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Zhuo Cheng'
          },
          {
            id: 'jinli',
            name: 'Jinli Ancient Street',
            description: 'A bustling ancient street capturing the charm of old Chengdu with snacks and crafts.',
            image: 'https://images.unsplash.com/photo-1610444648719-7988360d0144?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Cheng Feng'
          }
        ],
        itinerary: [
          { day: 1, activity: 'Arrival & Jinli Ancient Street', distance: '15km', duration: '4h' },
          { day: 2, activity: 'Panda Base & Wenshu Monastery', distance: '30km', duration: '8h' },
          { day: 3, activity: 'Dujiangyan Irrigation System', distance: '60km', duration: '6h' }
        ],
        mustTryFoods: [
          {
            id: 'mapo-tofu',
            name: 'Mapo Tofu',
            description: 'Silken tofu set in a spicy, numbing, and savory meat sauce.',
            image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=800&auto=format&fit=crop'
          },
          {
            id: 'hotpot',
            name: 'Sichuan Hotpot',
            description: 'The ultimate culinary experience with a simmering pot of spicy oil and varied ingredients.',
            image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop'
          }
        ],
        souvenirs: [
          {
            id: 'shu-embroidery',
            name: 'Shu Embroidery',
            description: 'One of the four great embroidery styles of China, known for its fine craftsmanship.',
            image: 'https://images.unsplash.com/photo-1533560737119-094e9f73367b?q=80&w=800&auto=format&fit=crop'
          },
          {
            id: 'panda-doll',
            name: 'Panda Silk Scrolls',
            description: 'Beautifully painted silk scrolls featuring giant pandas in bamboo forests.',
            image: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?q=80&w=800&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'hunan',
    name: 'Hunan',
    bannerImage: 'https://images.unsplash.com/photo-1599321950438-422830887163?q=80&w=2000&auto=format&fit=crop',
    summary: 'The floating sandstone peaks of Zhangjiajie and the spicy soul of Central China.',
    longDescription: 'Hunan is a land of dramatic verticality and intense flavor. Its crown jewel, Zhangjiajie, inspired the "Avatar" floating mountains with its otherworldly sandstone pillars. Beyond the nature, Hunan is the birthplace of Chairman Mao and a bastion of revolutionary history, all unified by a cuisine that prides itself on being the spiciest in the country.',
    gallery: [
      'https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564392102821-3e4e99f18b32?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601366533287-5ee4c763ae4e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599321950438-422830887163?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1627563175112-683a48e78550?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?q=80&w=1200&auto=format&fit=crop'
    ],
    cities: [
      {
        id: 'zhangjiajie',
        name: 'Zhangjiajie',
        description: 'A UNESCO World Heritage site featuring over 3,000 narrow sandstone pillars and peaks.',
        bestTime: 'April to May, September to October',
        essentials: ['Waterproof jacket', 'Hiking boots', 'Anti-fog spray for glasses'],
        culturalTips: [
          'The mountains are sacred to the Tujia people; respect their shrines.',
          'Monkeys in the park are wild; do not feed them or show food.',
          'Expect heavy mist; it adds to the "Avatar" atmosphere.'
        ],
        attractions: [
          {
            id: 'tianmen-mountain',
            name: 'Tianmen Mountain',
            description: 'Famous for the "Heaven\'s Gate" cave and one of the longest cable car rides in the world.',
            image: 'https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Zhou Hong'
          },
          {
            id: 'glass-bridge',
            name: 'Zhangjiajie Glass Bridge',
            description: 'The world\'s longest and highest glass-bottomed bridge spanning the Grand Canyon.',
            image: 'https://images.unsplash.com/photo-1601366533287-5ee4c763ae4e?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Li Wei'
          },
          {
            id: 'wulingyuan',
            name: 'Wulingyuan Scenic Area',
            description: 'The core of Zhangjiajie Nature Park where the iconic pillar mountains reside.',
            image: 'https://images.unsplash.com/photo-1627563175112-683a48e78550?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Xiao Ma'
          }
        ],
        itinerary: [
          { day: 1, activity: 'Tianmen Mountain Cable Car & Glass Walk', distance: '10km', duration: '6h' },
          { day: 2, activity: 'Wulingyuan (Yuanjiajie & Bailong Elevator)', distance: '25km', duration: '9h' },
          { day: 3, activity: 'Zhangjiajie Grand Canyon & Glass Bridge', distance: '40km', duration: '7h' }
        ],
        mustTryFoods: [
          {
            id: 'stinky-tofu',
            name: 'Changsha Stinky Tofu',
            description: 'Crispy black tofu fermented in a specialty brine and served with spicy sauce.',
            image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop'
          },
          {
            id: 'sanxiaguo',
            name: 'Tujia Sanxiaguo',
            description: 'A traditional Tujia hotpot with smoked meat, tofu, and seasonal vegetables.',
            image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=800&auto=format&fit=crop'
          }
        ],
        souvenirs: [
          {
            id: 'tujia-brocade',
            name: 'Tujia Brocade',
            description: 'Colorful hand-woven fabrics with traditional geometric patterns.',
            image: 'https://images.unsplash.com/photo-1533560737119-094e9f73367b?q=80&w=800&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'xinjiang',
    name: 'Xinjiang',
    bannerImage: 'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2000&auto=format&fit=crop',
    summary: 'The emerald grasslands of Ili and the majestic peaks of the Tianshan Mountains.',
    longDescription: 'Xinjiang is China\'s vast frontier, a land of extreme contrasts from the scorching Gobi Desert to the lush, Alpine-like valleys of Ili. The Ili region is particularly famous for its endless grasslands, wild apricot blossoms, and the deep blue of Sayram Lake. It is a melting pot of cultures where nomadic traditions still thrive under the gaze of the eternal snow-capped Tianshan peaks.',
    gallery: [
      'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518413033454-1c471effbd93?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1200&auto=format&fit=crop'
    ],
    cities: [
      {
        id: 'ili',
        name: 'Ili (Yining)',
        description: 'Known as the "wet island" of Central Asia, Ili is a paradise of grasslands and lavender fields.',
        bestTime: 'June to August (Grasslands), April (Apricot Blossoms)',
        essentials: ['Wide-brimmed hat', 'Sunscreen', 'Jacket for cool nights'],
        culturalTips: [
          'Respect Islamic dietary laws (Halal/Qingzhen) when visiting local restaurants.',
          'Always ask for permission before taking photos of local people.',
          'Bargaining is expected in the bazaars of Yining.'
        ],
        attractions: [
          {
            id: 'sayram-lake',
            name: 'Sayram Lake',
            description: 'The "Last Tear of the Atlantic," a high-altitude alpine lake with stunningly clear water.',
            image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Aydin Bakir'
          },
          {
            id: 'kalajun',
            name: 'Kalajun Grassland',
            description: 'A "human-shaped" meadow landscape that looks like a green velvet carpet.',
            image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Kurban Jan'
          },
          {
            id: 'guozigou',
            name: 'Guozigou Bridge',
            description: 'A modern engineering marvel winding through the beautiful Fruit Valley.',
            image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Yining Local'
          }
        ],
        itinerary: [
          { day: 1, activity: 'Yining Kazanqi Folk Village & Night Market', distance: '5km', duration: '4h' },
          { day: 2, activity: 'Sayram Lake Loop Drive & Guozigou Bridge', distance: '150km', duration: '8h' },
          { day: 3, activity: 'Kalajun Grassland Trekking', distance: '90km', duration: '9h' }
        ],
        mustTryFoods: [
          {
            id: 'roasted-lamb',
            name: 'Whole Roasted Lamb',
            description: 'The pinnacle of Xinjiang cuisine, tender meat seasoned with cumin and chili.',
            image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop'
          },
          {
            id: 'xinjiang-naan',
            name: 'Xinjiang Naan Bread',
            description: 'Freshly baked flatbread with sesame seeds, a staple of the local diet.',
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop'
          }
        ],
        souvenirs: [
          {
            id: 'lavender-oil',
            name: 'Ili Lavender Oil',
            description: 'High-quality essential oil from the vast lavender fields of the Ili valley.',
            image: 'https://images.unsplash.com/photo-1594631252845-29fc458681b3?q=80&w=800&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'yunnan',
    name: 'Yunnan',
    bannerImage: 'https://images.unsplash.com/photo-1581007871115-f14bc016e0a4?q=80&w=2000&auto=format&fit=crop',
    summary: 'The tropical paradise of Xishuangbanna, where wild elephants roam and the Dai culture thrives.',
    longDescription: 'Nestled at the southernmost tip of Yunnan, Xishuangbanna is China\'s only tropical rainforest sanctuary. Famous for its wild Asian elephants, dazzling peacock dances, and the vibrant Water Splashing Festival, this region feels like a hidden corner of Southeast Asia within China\'s borders. It is a land of golden pagodas, lush botanical gardens, and ancient tea trees, offering an experience completely distinct from the rest of the nation.',
    gallery: [
      'https://images.unsplash.com/photo-1581007871115-f14bc016e0a4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501333109491-6633b8606fbb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1528181304800-2f140819898f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1200&auto=format&fit=crop'
    ],
    cities: [
      {
        id: 'xishuangbanna',
        name: 'Xishuangbanna',
        description: 'A tropical garden city known for its exotic wildlife, ethnic Dai villages, and lush rainforests.',
        bestTime: 'November to April (Dry Season)',
        essentials: ['Insect repellent', 'Light breathable clothing', 'Rain jacket'],
        culturalTips: [
          'Respect the Dai ethnic customs in villages.',
          'The Water Splashing Festival in April is the most important holiday.',
          'Take off your shoes when entering Buddhist temples.'
        ],
        attractions: [
          {
            id: 'wild-elephant-valley',
            name: 'Wild Elephant Valley',
            description: 'The only place in China where you can see wild Asian elephants in their natural habitat.',
            image: 'https://images.unsplash.com/photo-1581007871115-f14bc016e0a4?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Nature Explorer'
          },
          {
            id: 'tropical-botanical-garden',
            name: 'Xishuangbanna Tropical Botanical Garden',
            description: 'A massive research base and garden featuring over 13,000 species of tropical plants.',
            image: 'https://images.unsplash.com/photo-1501333109491-6633b8606fbb?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Flora Wang'
          },
          {
            id: 'manting-park',
            name: 'Manting Park',
            description: 'An ancient imperial garden of the Dai royalty with stunning temples and evening shows.',
            image: 'https://images.unsplash.com/photo-1528181304800-2f140819898f?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Chen Wei'
          }
        ],
        itinerary: [
          { day: 1, activity: 'Manting Park & Gaozhuang Night Market', distance: '10km', duration: '5h' },
          { day: 2, activity: 'Wild Elephant Valley Discovery', distance: '45km', duration: '8h' },
          { day: 3, activity: 'Tropical Botanical Garden Tour', distance: '60km', duration: '7h' }
        ],
        mustTryFoods: [
          {
            id: 'dai-sticky-rice',
            name: 'Dai Pineapple Rice',
            description: 'Fragrant purple sticky rice steamed inside a hollowed-out fresh pineapple.',
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop'
          },
          {
            id: 'lemongrass-fish',
            name: 'Roasted Fish with Lemongrass',
            description: 'Fresh river fish stuffed with aromatic herbs and grilled over charcoal.',
            image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop'
          }
        ],
        souvenirs: [
          {
            id: 'pu-er-tea',
            name: 'Pu\'er Tea',
            description: 'World-famous fermented tea from the ancient tea mountains of Xishuangbanna.',
            image: 'https://images.unsplash.com/photo-1594631252845-29fc458681b3?q=80&w=800&auto=format&fit=crop'
          },
          {
            id: 'dai-brocade',
            name: 'Dai Brocade',
            description: 'Beautifully hand-woven fabric featuring traditional geometric patterns and colors.',
            image: 'https://images.unsplash.com/photo-1535633302704-c02fbc4d22de?q=80&w=800&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'beijing',
    name: 'Beijing',
    bannerImage: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=2000&auto=format&fit=crop',
    summary: 'The heart of Chinese history and modern political power.',
    longDescription: 'Beijing is a city of layers, where 3,000 years of history meet the cutting edge of the 21st century. It is the majestic theater of China\'s imperial past, home to the sprawling Forbidden City and the world-renowned Great Wall. Yet, just a few miles from these ancient stones, futuristic glass skyscrapers and a thriving underground arts scene define the new face of the nation.',
    gallery: [
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1547984609-9a8a7c4573d6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610444648719-7988360d0144?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599572412519-58f9593f9e05?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?q=80&w=1200&auto=format&fit=crop'
    ],
    cities: [
      {
        id: 'beijing-city',
        name: 'Beijing',
        description: 'The imperial capital with landmarks like the Great Wall and Forbidden City.',
        bestTime: 'September to October (Autumn)',
        essentials: ['Walking shoes', 'VPN for connectivity', 'Alipay/WeChat Pay'],
        culturalTips: [
          'Punctuality is appreciated.',
          'Learn the history before visiting temples.',
          'Try Peking Duck!'
        ],
        attractions: [
          {
            id: 'great-wall',
            name: 'The Great Wall (Mutianyu)',
            description: 'Witness the architectural marvel spanning thousands of miles.',
            image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Liu Yang'
          },
          {
            id: 'forbidden-city',
            name: 'The Forbidden City',
            description: 'The world\'s largest imperial palace complex, home to 24 emperors.',
            image: 'https://images.unsplash.com/photo-1547984609-9a8a7c4573d6?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Chen Li'
          }
        ],
        itinerary: [
          { day: 1, activity: 'Forbidden City & Jingshan Park', distance: '10km', duration: '7h' },
          { day: 2, activity: 'Great Wall Exploration', distance: '70km', duration: '9h' },
          { day: 3, activity: 'Summer Palace & Olympic Park', distance: '20km', duration: '6h' }
        ],
        mustTryFoods: [
          {
            id: 'peking-duck',
            name: 'Peking Roasted Duck',
            description: 'World-famous dish prized for its crispy skin and tender meat.',
            image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=800&auto=format&fit=crop'
          },
          {
            id: 'jiaozi',
            name: 'Handmade Dumplings',
            description: 'Classic northern Chinese staple with various savory fillings.',
            image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=800&auto=format&fit=crop'
          }
        ],
        souvenirs: [
          {
            id: 'cloisonne',
            name: 'Beijing Cloisonné',
            description: 'Intricate enamelware made by soldering copper wires and colored glaze.',
            image: 'https://images.unsplash.com/photo-1617502941125-96894c4897e9?q=80&w=800&auto=format&fit=crop'
          },
          {
            id: 'tea',
            name: 'Jasmine Tea',
            description: 'Delicate floral tea that has been a favorite in Beijing for centuries.',
            image: 'https://images.unsplash.com/photo-1594631252845-29fc458681b3?q=80&w=800&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    bannerImage: 'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?q=80&w=2000&auto=format&fit=crop',
    summary: 'The Pearl of the Orient, where East meets West in a futuristic skyline.',
    longDescription: 'Shanghai is the pulse of modern China. Once a humble fishing village, it transformed into a global financial hub with an architectural mix of colonial-era Bund buildings and sci-fi skyscrapers in Pudong. It is a city of glamour, fashion, and some of the world’s most sophisticated dining experiences, all while maintaining its unique "Haipai" culture.',
    gallery: [
      'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1547984609-9a8a7c4573d6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599572412519-58f9593f9e05?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518413033454-1c471effbd93?q=80&w=1200&auto=format&fit=crop'
    ],
    cities: [
      {
        id: 'shanghai-city',
        name: 'Shanghai',
        description: 'A global metropolis blending traditional gardens with high-speed development.',
        bestTime: 'October to November (Autumn)',
        essentials: ['Digital maps', 'Metro pass', 'Fashionable attire'],
        culturalTips: [
          'The city moves fast, be prepared.',
          'English is widely spoken in service areas.',
          'Visit the Bund both day and night.'
        ],
        attractions: [
          {
            id: 'the-bund',
            name: 'The Bund',
            description: 'A waterfront area showcasing colonial-era architecture and Pudong views.',
            image: 'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?q=80&w=1200&auto=format&fit=crop',
            photographer: 'Mark Thompson'
          }
        ],
        itinerary: [
          { day: 1, activity: 'The Bund & Nanjing Road', distance: '8km', duration: '6h' },
          { day: 2, activity: 'Yu Garden & French Concession', distance: '12km', duration: '8h' }
        ],
        mustTryFoods: [
          {
            id: 'xiaolongbao',
            name: 'Soup Dumplings',
            description: 'Delicate steamed buns filled with hot, savory broth and meat.',
            image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop'
          }
        ],
        souvenirs: [
          {
            id: 'cheongsam',
            name: 'Qipao (Cheongsam)',
            description: 'Traditional Chinese dress that gained international fame in 1920s Shanghai.',
            image: 'https://images.unsplash.com/photo-1533560737119-094e9f73367b?q=80&w=800&auto=format&fit=crop'
          }
        ]
      }
    ]
  }
];
