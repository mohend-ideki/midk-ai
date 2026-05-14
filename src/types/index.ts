export interface UserProfile {
  uid: string;
  username: string;
  displayName: string;
  email: string;
  bio: string;
  privacy: {
    publicProfile: boolean;
    searchable: boolean;
  };
  stats: {
    posts: number;
    likes: number;
    products: number;
  };
  friends: string[];
  createdAt?: any;
  updatedAt?: any;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  text: string;
  likes: number;
  createdAt: any;
}

export interface Celeb {
  username: string;
  displayName: string;
  bio: string;
  verified: boolean;
  followers: number;
}

export interface CelebPost {
  id: string;
  author: string;
  displayName: string;
  time: string;
  ts: number;
  text: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
}

export interface NewsArticle {
  cat: string;
  tag: string;
  title: string;
  desc: string;
  img: string;
  time: string;
  author: string;
}

export interface StoreItem {
  id: number;
  cat: string;
  name: string;
  price: string;
  rating: number;
  img: string;
}

export interface Product {
  id: string;
  sellerId: string;
  sellerName: string;
  name: string;
  price: string;
  image?: string;
  status: string;
  createdAt: any;
}

export interface Message {
  id: string;
  text: string;
  createdAt: any;
}

export interface CardItem {
  name: string;
  category: string;
  desc: string;
  url: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
}

export type ViewId = 
  | 'feed' 
  | 'celebs' 
  | 'friends' 
  | 'pages' 
  | 'news' 
  | 'markets' 
  | 'marketplace' 
  | 'store' 
  | 'messages' 
  | 'profile' 
  | 'settings'
  | 'ai';
