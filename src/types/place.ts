
import { ImageSourcePropType } from 'react-native';

export interface Place {
  id: string;
  name: string;
  description: string;
  country: string;
  image: ImageSourcePropType;
  visited: boolean;
}