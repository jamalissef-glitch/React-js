import React from "react";
import ContactItem from "./ContactItem";
import ContactApp from "./ContactApp";

const ContactList = ({ contacts, dispatch, setEditingContact }) => {
  return (
    <ul>
      {contacts.map((contact) => (
        <ContactItem
          key={contact.id}
          contact={contact}
          dispatch={dispatch}
          setEditingContact={setEditingContact}
        />
      ))}
    </ul>
  );
};

export default ContactList;
