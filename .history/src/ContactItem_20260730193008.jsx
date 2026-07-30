import React from "react";

const ContactItem = ({ contact, dispatch, setEditingContact }) => {
  const { id, name, email, phone, favorite } = contact;

  return (
    <li
      style={{
        border: "1px solid #030101",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "5px",
        listStyle: "none",
      }}
    >
      <strong>{name}</strong> {favorite && "⭐"}
      <p style={{ margin: "4px 0" }}>Email: {email}</p>
      <p style={{ margin: "4px 0" }}>Phone: {phone}</p>
      <button onClick={() => dispatch({ type: "toggleFavorite", payload: id })}>
        {favorite ? "Unfavorite" : "Favorite"}
      </button>{" "}
      <button onClick={() => setEditingContact(contact)}>Edit</button>{" "}
      <button onClick={() => dispatch({ type: "delete", payload: id })}>
        Delete
      </button>
    </li>
  );
};

export default ContactItem;
