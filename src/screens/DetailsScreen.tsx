import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Button, StyleSheet, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { onClickVisit, randomPlace } from '../redux/placesSlice';
import { Place } from '../types/place';
import { RootState } from '../redux/store';

export default function DetailsScreen() {
  const dispatch = useDispatch();
  const places = useSelector((state:RootState) => state.places);
  const handleToggle = (id: string) => {
    dispatch(onClickVisit(id));
  };
  console.log('a')


  return (
    <View style={{alignContent:'center',backgroundColor:'#000'}}>
        <Text>asd</Text>
        <Text>asd</Text>
        <Text>asd</Text>
        <Text>asd</Text>
        <Text>asd</Text>
        <Text>asd</Text>
        <Text>asd</Text>
        <Text>asd</Text>
        <Text>asd</Text>
        <Text>asd</Text>

    </View>
  );
}