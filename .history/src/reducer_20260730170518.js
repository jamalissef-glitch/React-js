export const initialState = []

export const reducer = (state, action) => {
 switch (action, type) {
  case 'add':
   return state.map((contact) => contact.id === action.payload.id ? action.payload : contact
   );

  case 'delete':
   return state.filter((contact) => contact.id !== action.payload
   );

  case 'toggleFavorite':
   return state.map((contact) => contact.id === action.payload ? { ...contact, favorite: !contact.payload }
    : contact
   );
 };
};
