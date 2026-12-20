import axios from "axios"
import { SquarePen, X } from "lucide-react"
import { useNavigate } from "react-router"
import CreateNote from "../pages/CreateNote"
import { useContext } from "react"
import { NoteContext } from "../context/NoteContext"
import api from "../api/axios"

const Card = ({note}) => {

    const navigate = useNavigate();

    const {notes, setNotes, setSelectedNote} = useContext(NoteContext);

    async function handleDelete(id) {

        try {
            await api.delete(`/delete/${id}`)

            setNotes(prevNotes => prevNotes.filter(note=> (note._id !== id)))
            
        } catch (error) {
            console.error("Error in delete:", error)
        }
    }

    function handleEdit(note) {

        setSelectedNote(note)
        navigate("/create");

        
        
    }
    return (
        <div className="flex p-2">
            <div className="bg-neutral-900 w-80 h-60 p-5 rounded-xl border border-neutral-700 hover:bg-neutral-800 transition-all duration-300 ease-in-out -translate-y-1.5 hover:scale-[1.02] hover:shadow-xl cursor-pointer ">
                <div className="flex justify-between gap-1 mb-3">
                    <button onClick={()=> handleDelete(note._id)}>
                        <X size={20} />
                    </button>
                    <button onClick={() => handleEdit(note)}>
                        <SquarePen size={20} />
                    </button>
                    </div>
                <h2 className="text-xl font-semibold line-clamp-1">{note.title}</h2>
                <p className="mt-3 line-clamp-4">{note.content}</p>
            </div>
        </div>
    )
}

export default Card
