
export interface Attraction {
  id: string;
  name: string;
  description: string;
  image: string;
  photographer: string;
}

export interface Food {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface Souvenir {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface City {
  id: string;
  name: string;
  description: string;
  attractions: Attraction[];
  bestTime: string;
  essentials: string[];
  culturalTips: string[];
  itinerary: ItineraryItem[];
  mustTryFoods: Food[];
  souvenirs: Souvenir[];
}

export interface ItineraryItem {
  day: number;
  activity: string;
  distance: string;
  duration: string;
}

export interface Province {
  id: string;
  name: string;
  bannerImage: string;
  summary: string;
  longDescription: string;
  cities: City[];
  gallery?: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface UserShare {
  id: string;
  userName: string;
  userAvatar: string;
  location: string;
  title: string;
  description: string;
  image: string;
  likes: number;
  comments: number;
  tags: string[];
  timestamp: string;
}
