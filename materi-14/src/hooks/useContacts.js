import { useReducer, useEffect, useCallback } from "react";

const initialState = {
    contacts: [],
    loading: true,
    error: null
};

function contactsReducer(state, action) {
    switch (action.type) {
        case "FETCH_START":
            return { ...state, loading: true, error: null };
        case "FETCH_SUCCESS":
            return { ...state, loading: false, error: null, contacts: action.payload };
        case "FETCH_ERROR":
            return { ...state, loading: false, error: action.payload };
        case "ADD_CONTACT":
            return { ...state, contacts: [...state.contacts, action.payload] };
        case "EDIT_CONTACT":
            return {
                ...state,
                contacts: state.contacts.map((contact) =>
                    contact.id === action.payload.id ? action.payload : contact
                )
            };
        case "DELETE_CONTACT":
            return {
                ...state,
                contacts: state.contacts.filter((contact) => contact.id !== action.payload)
            };
        default:
            return state;
    }
}

export function useContacts(url = "/contacts.json") {
    const [state, dispatch] = useReducer(contactsReducer, initialState);

    const loadContacts = useCallback(async () => {
        dispatch({ type: "FETCH_START" });
        try {
            const response = await fetch(url, { cache: "no-store" });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            if (!Array.isArray(data)) {
                throw new Error("Format data kontak tidak valid");
            }
            dispatch({ type: "FETCH_SUCCESS", payload: data });
        } catch (err) {
            dispatch({
                type: "FETCH_ERROR",
                payload: err.message || "Gagal memuat kontak."
            });
        }
    }, [url]);

    useEffect(() => {
        loadContacts();
    }, [loadContacts]);

    const addContact = useCallback((contactData) => {
        const newId =
            typeof crypto !== "undefined" && crypto.randomUUID
                ? `ctc-${crypto.randomUUID().slice(0, 8)}`
                : `ctc-${Date.now()}`;

        dispatch({
            type: "ADD_CONTACT",
            payload: {
                id: newId,
                nama: contactData.nama,
                email: contactData.email,
                kategori: contactData.kategori
            }
        });
    }, []);

    const editContact = useCallback((updatedContact) => {
        dispatch({ type: "EDIT_CONTACT", payload: updatedContact });
    }, []);

    const deleteContact = useCallback((id) => {
        dispatch({ type: "DELETE_CONTACT", payload: id });
    }, []);

    return {
        contacts: state.contacts,
        loading: state.loading,
        error: state.error,
        retry: loadContacts,
        addContact,
        editContact,
        deleteContact
    };
}