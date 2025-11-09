import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
// import VisitedScreen from '../screens/VisitedScreen';
// import DetailsScreen from '../screens/DetailsScreen';
import { navigationRef } from './navigationService';
import DetailsScreen from '../screens/DetailsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  console.log('a')
  return (
    <NavigationContainer 
>
      <Stack.Navigator>
        {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
        <Stack.Screen name="DetailsScreen" component={DetailsScreen} />

        {/* <Stack.Screen name="Random" component={RandomScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}