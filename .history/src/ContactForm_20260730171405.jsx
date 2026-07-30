import { useState, useEffect } from "react";

const ContactFrom = ({ dispatch, editingContact, setEditingContact }) => {
  const [contact, setContact] = useState(
    editingContact || { id: null, name: "", email: "", phone: "" },
  );
};
