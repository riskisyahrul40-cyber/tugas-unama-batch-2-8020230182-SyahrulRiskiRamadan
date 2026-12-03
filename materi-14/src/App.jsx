import React, { useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext.jsx";
import { useContacts } from "./hooks/useContacts.js";
import Header from "./components/Header.jsx";
import ContactForm from "./components/ContactForm.jsx";
import ContactList from "./components/ContactList.jsx";

function ContactsAppContent() {
    const { theme } = useTheme();
    const {
        contacts,
        loading,
        error,
        retry,
        addContact,
        editContact,
        deleteContact
    } = useContacts("/contacts.json");

    const [editingContact, setEditingContact] = useState(null);

    const handleSaveContact = (formData) => {
        if (formData.id) {
            editContact(formData);
            setEditingContact(null);
        } else {
            addContact(formData);
        }
    };

    const handleDeleteContact = (id) => {
        if (editingContact && editingContact.id === id) {
            setEditingContact(null);
        }
        deleteContact(id);
    };

    return (
        <div className={`page-wrapper ${theme === "dark" ? "theme-dark" : "theme-light"}`}>
            <main className="app-container">
                <Header />

                <ContactForm
                    onSave={handleSaveContact}
                    editingContact={editingContact}
                    onCancelEdit={() => setEditingContact(null)}
                />

                <ContactList
                    contacts={contacts}
                    loading={loading}
                    error={error}
                    onRetry={retry}
                    onEdit={(contact) => setEditingContact(contact)}
                    onDelete={handleDeleteContact}
                    editingId={editingContact?.id || null}
                />
            </main>
        </div>
    );
}

function App() {
    return (
        <ThemeProvider>
            <ContactsAppContent />
        </ThemeProvider>
    );
}

export default App;