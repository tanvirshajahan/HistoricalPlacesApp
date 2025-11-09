import { Place } from "../types/place";

export const places :Place[] = [
  { id: '1', name: 'Pulau Langkawi', country: 'Malaysia', description: 'Pulau Langkawi is a lush archipelago of 99 islands off Malaysia’s north-western coast, famed for white-sand beaches, jungle-clad hills, and the UNESCO Global Geopark status of its main island',     
    image: require('../assets/images/langkawi.jpg'), visited: false },
  { id: '2', name: 'Pyramids of Giza', country: 'Egypt', description: 'The Pyramids of Giza are ancient and monumental burial structures built during Egypt’s 4th Dynasty (c. 2575–c. 2465 BCE) on the Giza Plateau; they remain one of the world’s most iconic archaeological sites.', 
    image: require('../assets/images/Pyramid.jpg'), visited: false },
  { id: '3', name: 'Machu Picchu', country: 'Peru', description: 'Machu Picchu is a 15th-century Inca citadel perched at 2,430 metres above sea level in the Andes; its terraces and walls seem to grow out of the mountain ridge, making it a legendary archaeological wonder.', 
    image:require('../assets/images/Machu.jpg'), visited: false },
  { id: '4', name: 'Taj Mahal', country: 'India', description: 'The Taj Mahal is a white-marble mausoleum in Agra, India, built by Emperor Shah Jahān in memory of his wife Mumtāz Mahal; it stands as a supreme example of Mughal architecture and love memorial.', 
    image:require('../assets/images/TajMahal.jpg'), visited: true },
];