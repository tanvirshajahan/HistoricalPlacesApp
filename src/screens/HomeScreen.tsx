import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Button, StyleSheet, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { onClickVisit, randomPlace } from '../redux/placesSlice';
import { Place } from '../types/place';
import { RootState } from '../redux/store';
import DetailsScreen from '../screens/DetailsScreen';
// import { navigate } from '../navigation/navigationService';

export default function HomeScreen() {
  const dispatch = useDispatch();
  const places = useSelector((state:RootState) => state.places);
  // const navigation = useNavigation();

  const handleToggle = (id: string) => {
    dispatch(onClickVisit(id));
  };

  const handleRandom = () => {
    dispatch(randomPlace());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏛 Historical Places</Text>

      {/* <Button title="Show Random Unvisited Place" onPress={handleRandom} /> */}

     <FlatList
  data={places}
  keyExtractor={item => item.id.toString()}
  contentContainerStyle={{ padding: 16 }}
  renderItem={({ item }) => (
    <TouchableOpacity
      style={[styles.card, item.visited && styles.cardVisited]}
      onPress={() => console.log('a')}
      activeOpacity={0.8}
    >
      <Image
        source={ item.image }
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.country}>{item.country}</Text>
        <Text numberOfLines={3} style={styles.desc}>
          {item.description}
        </Text>

        <View style={styles.statusBadge}>
          <Text style={[styles.statusText, item.visited ? styles.visitedText : styles.notVisitedText]}>
            {item.visited ? 'Visited' : 'Not Visited'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  )}
/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  item: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
  },
  visited: {
    backgroundColor: '#d1f7d6',
  },
  name: { fontWeight: 'bold', fontSize: 16 },
  desc: { color: '#fff', marginVertical: 4 },
  status: { fontStyle: 'italic', color: '#333' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardVisited: {
    opacity: 0.8,
    backgroundColor: '#f0f7f0',
  },
  image: {
    width: 110,
    height: 110,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  country: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  desc: {
    fontSize: 13,
    color: '#444',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    marginTop: 8,
    backgroundColor: '#eee',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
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

});
