import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { onClickVisit } from '../redux/placesSlice';
import { Place } from '../types/place';
import { placeImages } from '../assets/images';
import { RootState } from '../redux/store';

export default function DetailsScreen() {
  const dispatch = useDispatch();
  const route = useRoute();
  const navigation = useNavigation();
  const itemParam = route.params as Place;

  const item = useSelector((state: RootState) =>
    state.places.find(p => p.id === itemParam.id)
  );

  const handleToggle = () => {
    dispatch(onClickVisit(item?.id));
  };

  if (!item || !item.image) return <Text style={styles.notFound}>Place not found</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Back Button */}
       <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Image source={placeImages['back']} style={styles.backIcon} />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Image
          source={placeImages[item.image as keyof typeof placeImages]}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.infoContainer}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.location}>{item.country}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, item.visited && styles.buttonVisited]}
          onPress={handleToggle}
        >
          <Text style={styles.buttonText}>
            {item.visited ? 'Visited' : 'Mark as Visited'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f7f9fc',
    flexGrow: 1,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  backText: {
    fontSize: 16,
    color: '#1e3d59',
    marginLeft: 6,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 20,
  },
  infoContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e3d59',
    marginBottom: 8,
  },
  location: {
    fontSize: 16,
    color: '#555',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#1e90ff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonVisited: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
   backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  notFound: {
    color: '#b71c1c',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
});
