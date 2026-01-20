
import { SafetyDocument, User } from './types';

export const DEPARTEMENTS = [
  "Cobalt", "HR", "Power Plant", "Équipement", "Construction", 
  "Water Plant", "Acid Plant", "Logistique", "Technologie", "Safety"
];

export const MOCK_USERS: Partial<User>[] = [
  { matricule: "G1-778", nom: "Kabasele", postNom: "Jean", dept: "Cobalt", domaine: "Extraction" },
  { matricule: "G1-902", nom: "Mbuyi", postNom: "Sarah", dept: "HR", domaine: "Social" },
  { matricule: "G1-445", nom: "Lunda", postNom: "Pierre", dept: "Safety", domaine: "Inspection" },
  { matricule: "G1-112", nom: "Tshibanda", postNom: "Marc", dept: "Logistique", domaine: "Transport" },
];

export const NEWS_DATA = [
  {
    id: '1',
    title: "Nouvelle prime de sécurité",
    content: "Validée par le syndicat pour tous les travailleurs. Les détails seront communiqués lors de la prochaine assemblée.",
    date: "2024-05-20",
    category: "Safety"
  },
  {
    id: '2',
    title: "Mise à jour des EPI",
    content: "Les nouveaux casques avec visières intégrées sont disponibles au magasin central.",
    date: "2024-05-18",
    category: "Safety"
  }
];

export const INITIAL_DOCUMENTS: SafetyDocument[] = [
  {
    id: '1',
    title: "Guide Complet des EPI 2024",
    author: "Département Safety",
    description: "Manuel détaillé sur l'utilisation et l'entretien des équipements de protection individuelle.",
    pdfUrl: "https://example.com/guide-epi.pdf",
    date: "2024-01-10",
    category: "EPI"
  }
];
