
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Which planet is known as the 'Red Planet'?",
    imageUrl: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=800",
    options: [
      { id: 'A', text: 'Venus', isCorrect: false },
      { id: 'B', text: 'Mars', isCorrect: true },
      { id: 'C', text: 'Jupiter', isCorrect: false },
      { id: 'D', text: 'Saturn', isCorrect: false }
    ]
  },
  {
    id: 2,
    text: "Who wrote the play 'Romeo and Juliet'?",
    imageUrl: "https://wallpapers.com/images/high/romeo-and-juliet-3000-x-2000-picture-zbag1zbd875hqz7z.webp",
    options: [
      { id: 'A', text: 'Charles Dickens', isCorrect: false },
      { id: 'B', text: 'Mark Twain', isCorrect: false },
      { id: 'C', text: 'William Shakespeare', isCorrect: true },
      { id: 'D', text: 'Jane Austen', isCorrect: false }
    ]
  },
  {
    id: 3,
    text: "What is the largest ocean on Earth?",
    imageUrl: "https://marsemfim.com.br/wp-content/uploads/2020/12/encontro-de-oceanos.jpg",
    options: [
      { id: 'A', text: 'Pacific Ocean', isCorrect: true },
      { id: 'B', text: 'Indian Ocean', isCorrect: false },
      { id: 'C', text: 'Arctic Ocean', isCorrect: false },
      { id: 'D', text: 'Atlantic Ocean', isCorrect: false }
    ]
  },
  {
    id: 4,
    text: "In which year did the Titanic sink?",
    imageUrl: "https://static.nationalgeographicbrasil.com/files/styles/image_3200/public/nationalgeographic762774.jpg?w=1900&h=1268",
    options: [
      { id: 'A', text: '1905', isCorrect: false },
      { id: 'B', text: '1912', isCorrect: true },
      { id: 'C', text: '1920', isCorrect: false },
      { id: 'D', text: '1898', isCorrect: false }
    ]
  },
  {
    id: 5,
    text: "What is the chemical symbol for Gold?",
    imageUrl: "https://static.mundoeducacao.uol.com.br/mundoeducacao/2022/06/metais.jpg",
    options: [
      { id: 'A', text: 'Ag', isCorrect: false },
      { id: 'B', text: 'Pb', isCorrect: false },
      { id: 'C', text: 'Fe', isCorrect: false },
      { id: 'D', text: 'Au', isCorrect: true }
    ]
  },
  {
    id: 6,
    text: "Which country is home to the Kangaroo?",
    imageUrl: "https://media.australian.museum/media/dd/thumbnails/images/Red_Kangaroo_Peter_and_Shelly_some_rights_res.width-1200.c03bc40.jpg",
    options: [
      { id: 'A', text: 'South Africa', isCorrect: false },
      { id: 'B', text: 'Australia', isCorrect: true },
      { id: 'C', text: 'Brazil', isCorrect: false },
      { id: 'D', text: 'India', isCorrect: false }
    ]
  },
  {
    id: 7,
    text: "How many continents are there on Earth?",
    imageUrl: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&q=80&w=800",
    options: [
      { id: 'A', text: '5', isCorrect: false },
      { id: 'B', text: '6', isCorrect: false },
      { id: 'C', text: '7', isCorrect: true },
      { id: 'D', text: '8', isCorrect: false }
    ]
  },
  {
    id: 8,
    text: "What is the capital city of France?",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800",
    options: [
      { id: 'A', text: 'Paris', isCorrect: true },
      { id: 'B', text: 'London', isCorrect: false },
      { id: 'C', text: 'Lyon', isCorrect: false },
      { id: 'D', text: 'Rome', isCorrect: false }
    ]
  },
  {
    id: 9,
    text: "Which gas do plants absorb from the atmosphere for photosynthesis?",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    options: [
      { id: 'A', text: 'Oxygen', isCorrect: false },
      { id: 'B', text: 'Carbon Dioxide', isCorrect: true },
      { id: 'C', text: 'Nitrogen', isCorrect: false },
      { id: 'D', text: 'Hydrogen', isCorrect: false }
    ]
  },
  {
    id: 10,
    text: "Who painted the 'Mona Lisa'?",
    imageUrl: "https://www.arsmundi.de/media/b9/89/b4/1682672344/amMagazin_MonaLisa_Teaser.jpg?ts=1682673034",
    options: [
      { id: 'A', text: 'Vincent van Gogh', isCorrect: false },
      { id: 'B', text: 'Pablo Picasso', isCorrect: false },
      { id: 'C', text: 'Leonardo da Vinci', isCorrect: true },
      { id: 'D', text: 'Michelangelo', isCorrect: false }
    ]
  },
  {
    id: 11,
    text: "Which is the smallest country in the world?",
    imageUrl: "https://img.odcdn.com.br/wp-content/uploads/2023/06/vaticano.png",
    options: [
      { id: 'A', text: 'Monaco', isCorrect: false },
      { id: 'B', text: 'Vatican City', isCorrect: true },
      { id: 'C', text: 'San Marino', isCorrect: false },
      { id: 'D', text: 'Malta', isCorrect: false }
    ]
  },
  {
    id: 12,
    text: "What is the hardest natural substance on Earth?",
    imageUrl: "https://blog.helderjoalheiros.com.br/wp-content/uploads/elementor/thumbs/pedras-preciosas-qpt0v0pwpax2zumtchhfbga5mu69bnm58qze6f9hsc.png",
    options: [
      { id: 'A', text: 'Gold', isCorrect: false },
      { id: 'B', text: 'Iron', isCorrect: false },
      { id: 'C', text: 'Quartz', isCorrect: false },
      { id: 'D', text: 'Diamond', isCorrect: true }
    ]
  },
  {
    id: 13,
    text: "Which language has the most native speakers in the world?",
    imageUrl: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&q=80&w=800",
    options: [
      { id: 'A', text: 'English', isCorrect: false },
      { id: 'B', text: 'Spanish', isCorrect: false },
      { id: 'C', text: 'Mandarin Chinese', isCorrect: true },
      { id: 'D', text: 'Hindi', isCorrect: false }
    ]
  },
  {
    id: 14,
    text: "What is the largest bone in the human body?",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    options: [
      { id: 'A', text: 'Skull', isCorrect: false },
      { id: 'B', text: 'Femur', isCorrect: true },
      { id: 'C', text: 'Humerus', isCorrect: false },
      { id: 'D', text: 'Tibia', isCorrect: false }
    ]
  },
  {
    id: 15,
    text: "Which element does 'O' represent on the periodic table?",
    imageUrl: "https://super.abril.com.br/wp-content/uploads/2019/06/site_misturaquimica.png?crop=1&resize=1212,909",
    options: [
      { id: 'A', text: 'Osmium', isCorrect: false },
      { id: 'B', text: 'Oxygen', isCorrect: true },
      { id: 'C', text: 'Oganesson', isCorrect: false },
      { id: 'D', text: 'Ozone', isCorrect: false }
    ]
  }
];

export const KAHOOT_COLORS = [
  '#3db62f', // Green
  '#1368ce', // Blue
  '#d89e00', // Yellow
  '#4c4437'  // Brown
];

export const KAHOOT_SHAPES = [
  'polygon(50% 0%, 0% 100%, 100% 100%)', // Triangle
  'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond
  'circle(50% at 50% 50%)', // Circle
  'inset(0%)' // Square
];
