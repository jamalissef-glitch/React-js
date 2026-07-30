import { useState, useEffect, use } from "react";

const ContactFrom = ({ dispatch, editingContact, setEditingContact }) => {
  const [contact, setContact] = useState(
    editingContact || { id: null, name: "", email: "", phone: "" },
  );

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (editingContact) {
      setContact(editingContact);
      setIsEditing(true);
    }
  }, [editingContact]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  };
};
