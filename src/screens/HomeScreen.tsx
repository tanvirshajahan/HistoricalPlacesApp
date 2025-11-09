import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { onClickVisit, randomPlace } from '../redux/placesSlice';
import { RootState } from '../redux/store';
import { useNavigation } from '@react-navigation/native';
import { placeImages } from '../assets/images';

export default function HomeScreen() {
  const places = useSelector((state: RootState) => state.places);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  console.log('asd')
   // Toggle visited state
  const toggleVisited = (id: string) => {
    dispatch(onClickVisit(id));
  };
  const handleRandom = () => {
    const unvisited = places.filter(p => !p.visited);
    if (unvisited.length === 0) {
      Alert.alert("You have Visited Every Place."); 
      return 
    }
     
    const randomIndex = Math.floor(Math.random() * unvisited.length);
    const randomPlace = unvisited[randomIndex];

    navigation.navigate('DetailsScreen', randomPlace);
  };

  return (
    <View style={styles.container}>
     <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
  <Text style={[styles.title, { flex: 0.7 }]}>Historical Places</Text>
  
  <TouchableOpacity  style={{
      flex: 0.3,
      alignItems: 'center',
      paddingVertical: 8,
      borderWidth: 1,
      borderColor: '#1e90ff',
      borderRadius: 8,
     }} 
     onPress={handleRandom}>
    <Text style={styles.surpriseButtonText}>Surprise Me</Text>
  </TouchableOpacity>
</View>

      <FlatList
        data={places}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, item.visited && styles.cardVisited]}
            onPress={() => navigation.navigate('DetailsScreen', item)}
            activeOpacity={0.8}
          >
            <Image
              source={placeImages[item.image as keyof typeof placeImages]}
              style={styles.image}
              resizeMode="cover"
            />

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.country}>{item.country}</Text>
              <Text numberOfLines={3} style={styles.desc}>
                {item.description}
              </Text>

              <TouchableOpacity
                style={[styles.statusBadge, item.visited && styles.buttonVisited]}
                onPress={() => toggleVisited(item.id)}
              >
                <Text style={[styles.statusText, item.visited ? styles.visitedText : styles.notVisitedText]}>
                  {item.visited ? 'Visited' : 'Not Visited'}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f7f9fc', // soft light background
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#1e3d59',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  cardVisited: {
    opacity: 0.9,
    backgroundColor: '#e0f7e9',
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3d59',
  },
  country: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
  },
  desc: {
    fontSize: 13,
    color: '#666',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    marginTop: 8,
    backgroundColor: '#eef2f7',
    borderRadius: 8,
    // paddingHorizontal: 10,
    // paddingVertical: 5,
    padding:10
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  visitedText: {
    color: '#2e7d32',
  },
  notVisitedText: {
    color: '#b71c1c',
  },
  surpriseButtonText: {
    color: '#1e90ff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonVisited: 
  { 
    backgroundColor: '#4CAF50' 
  },

});
