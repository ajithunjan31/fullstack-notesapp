import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router';
import { NoteContext } from '../context/NoteContext';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

const CreateNote = () => {

    const navigate = useNavigate();

    const { selectedNote, setSelectedNote } = useContext(NoteContext);
    const { fetchNotes } = useContext(NoteContext);

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (!user) {
            navigate("/");
        }
        if (selectedNote) {
            setTitle(selectedNote.title);
            setContent(selectedNote.content);
        }
    }, [selectedNote])


    async function handleSubmit(e) {

        e.preventDefault()

        if (selectedNote) {
            try {
                await api.put(`/update/${selectedNote._id}`, {
                    title: title,
                    content: content
                })
                fetchNotes()
                setSelectedNote(null);
            } catch (error) {
                console.error("Error in updating note:", error)
            } finally {
                setLoading(false)
            }
        } else {

            try {
                await api.post("/create", {
                    title: title,
                    content: content
                })
                fetchNotes()
            } catch (error) {
                console.error("Error in creating note:", error)
            } finally {
                setLoading(false)
            }

        }

        navigate("/");

    }

    return (
        <div className="min-h-screen bg-base-200 px-4 py-12">

            <div className="mt-15 max-w-2xl mx-auto">

                {/* Heading */}
                <div className="mb-8">
                    {
                        selectedNote ? (<h1 className="text-3xl font-bold">
                            Update Note
                        </h1>) : (<h1 className="text-3xl font-bold">
                            Create a New Note
                        </h1>)
                    }
                    <p className="text-base-content/60 mt-2">
                        Capture your thoughts and ideas.
                    </p>
                </div>

                {/* Form Card */}
                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Title */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">
                                        Note Title
                                    </span>
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    placeholder="Enter note title..."
                                    className="input input-bordered w-full"
                                    required
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </div>

                            {/* Description */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">
                                        Content
                                    </span>
                                </label>

                                <textarea
                                    name="content"
                                    placeholder="Write your thoughts here..."
                                    className="textarea textarea-bordered w-full min-h-48"
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    required
                                />
                            </div>


                            {/* Buttons */}
                            <div className="flex justify-end gap-3 pt-4">

                                <button
                                    type="button"
                                    className="btn btn-ghost"
                                    onClick={() => navigate("/")}
                                >
                                    Cancel
                                </button>

                                {
                                    selectedNote ? (<button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Update Note
                                    </button>) : (<button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Save Note
                                    </button>)
                                }

                            </div>

                        </form>

                    </div>
                </div>

            </div>
        </div>
    )
}

export default CreateNote
