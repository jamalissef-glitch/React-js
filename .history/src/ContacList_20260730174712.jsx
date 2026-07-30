import React from "react";
import ContactItem from "./ContactItem";
import ContactApp from "./ContactApp";

const ContactList = ({ contacts, dispatch, setEditingContact }) => {
  if (!contacts || contacts.length === 0) {
    return <p>Weli wax contact ah ma jiraan.</p>;
  }

  return (
    <ul style={{ paddingLeft: 0 }}>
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
