
import { ImageSourcePropType } from 'react-native';

export interface Place {
  id: string;
  name: string;
  description: string;
  country: string;
  image: string | undefined;
  visited: boolean;
}

export type RootStackParamList = {
  Home: undefined;
  DetailsScreen: { place: Place };
};