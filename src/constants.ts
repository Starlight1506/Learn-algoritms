import { 
  Code2, 
  Search, 
  ArrowUpDown, 
  Coins, 
  Blocks, 
  BrainCircuit, 
  Zap,
  CheckCircle2,
  ListRestart
} from 'lucide-react';

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
}

export const MODULES: Module[] = [
  {
    id: 'intro',
    title: "Algoritm Nima?",
    description: "Algoritm bu - biror maqsadga erishish uchun qilinadigan qadamlar ketma-ketligi.",
    icon: Blocks,
    color: "bg-yellow-400"
  },
  {
    id: 'properties',
    title: "Xususiyatlar",
    description: "Algoritmlarning 7 ta oltin qoidasi bilan tanishamiz.",
    icon: CheckCircle2,
    color: "bg-green-400"
  },
  {
    id: 'max',
    title: "Eng Kattasini Top!",
    description: "Sonlar orasidan eng katta qiymatni qanday tez topsak bo'ladi?",
    icon: Zap,
    color: "bg-blue-400"
  },
  {
    id: 'search',
    title: "Qidiruv Sirlari",
    description: "Chiziqli va Binar qidiruv: qaysi biri aqlliroq?",
    icon: Search,
    color: "bg-purple-400"
  },
  {
    id: 'sort',
    title: "Tartiblash",
    description: "Pufakchali saralash yordamida hamma narsani joy-joyiga qo'yamiz.",
    icon: ArrowUpDown,
    color: "bg-pink-400"
  },
  {
    id: 'greedy',
    title: "Ochko'z Algoritmlar",
    description: "Eng kam tangalar bilan qaytim berishni o'rganamiz.",
    icon: Coins,
    color: "bg-orange-400"
  },
  {
    id: 'bigo',
    title: "Big-O (Tezlik)",
    description: "Algoritmlarning tezligini o'lchashni o'rganamiz.",
    icon: BrainCircuit,
    color: "bg-indigo-400"
  }
];
