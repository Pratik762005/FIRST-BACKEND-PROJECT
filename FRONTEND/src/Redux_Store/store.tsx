import {configureStore} from '@reduxjs/toolkit';
import  {counterReducer, messageReducer}  from './reducer';

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        message: messageReducer
    },
});

