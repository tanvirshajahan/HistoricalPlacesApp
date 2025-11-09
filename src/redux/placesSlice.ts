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
    }
})

export const { onClickVisit } = placesSlice.actions;
export default placesSlice.reducer;
