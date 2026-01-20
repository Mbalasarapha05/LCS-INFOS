
export type Role = 'admin' | 'chef' | 'travailleur';

export interface User {
  matricule: string;
  nom: string;
  postNom: string;
  domaine: string;
  telephone: string;
  dept: string;
  role: Role;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isPrivate: boolean;
  receiverId?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Safety' | 'Social' | 'General';
}

export interface ActionCard {
  title: string;
  icon: string;
  color: string;
  description: string;
}

export interface SafetyDocument {
  id: string;
  title: string;
  author: string;
  description: string;
  pdfUrl: string;
  date: string;
  category: string;
}
