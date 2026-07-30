import { useReducer, useState } from "react";
import { reducer, initialState } from "./reducer";
import ContactForm from "./ContactFrom";
import ContactList from "./ContactList";

const ContactApp = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [editingContact, setEditingContact] = useState(null);
};
