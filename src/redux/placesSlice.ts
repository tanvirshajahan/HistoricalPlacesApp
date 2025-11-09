import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { places } from '../data/placesData';


const placesSlice = createSlice({
    name:'places',
    initialState: places,
    reducers: {
        onClickVisit: (state,action)=>{
           return state.map(place =>
    place.id === action.payload ? { ...place, visited: !place.visited } : place
  );
        },
        randomPlace: (state) => {
          const unvisited = state.filter(p => !p.visited);
          const random = unvisited[Math.floor(Math.random() * unvisited.length)];
          return random ? [random] : [];
        },
    }
})

export const { randomPlace, onClickVisit } = placesSlice.actions;
export default placesSlice.reducer;
