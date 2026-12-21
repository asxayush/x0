import { configureStore } from "@reduxjs/toolkit";
import userReducer from './userSlice.js'
import messageReducer from './messageSlice.js'
import conversationReducer from './conversationSlice.js'

export const store = configureStore({
    reducer: {
       user: userReducer,
       conversation: conversationReducer,
       message: messageReducer
    },
});