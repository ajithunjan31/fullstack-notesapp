
import { createContext, useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext';
import api from '../api/axios';

export const NoteContext = createContext();

export function NoteProvider({ children }) {

    const { user, loading } = useContext(AuthContext);

    const [notes, setNotes] = useState([]);
    const [selectedNote, setSelectedNote] = useState(null);

    async function fetchNotes() {

        try {
            const res = await api.get("/")
            setNotes(res.data);

        } catch (error) {
            console.error("Error in fetching notes:", error)
        }
    }

    useEffect(() => {

        if (loading) return

        if (user) {
            fetchNotes();
        } else {
            setNotes([]);
        }

    }, [user, loading])


    return (
        <NoteContext.Provider
            value={{
                notes,
                setNotes,
                selectedNote,
                setSelectedNote,
                fetchNotes
            }}>
            {children}
        </NoteContext.Provider>
    )
}


