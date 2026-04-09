"use client"

import React, { useState } from 'react'
import toast from 'react-hot-toast'

function NotesClient({ initialNotes }) {
    const [notes, setNotes] = useState(initialNotes)
    const [title, setTitle] = useState("")
    const [author, setAuthor] = useState("")
    const [content, setContent] = useState("")
    const [loading, setLoading] = useState(false)
    const [editId, setEditId] = useState(null)
    const [editTitle, setEditTitle] = useState("")
    const [editAuthor, setEditAuthor] = useState("")
    const [editContent, setEditContent] = useState("")


    const formatDate = (dateString) => {
        return new Date(dateString).toISOString().split('T')[0]; // "2026-04-08"
    };
    const createNote = async (e) => {
        e.preventDefault();
        if (!title.trim() || !content.trim() || !author.trim()) {
            return;
        }
        setLoading(true);

        try {
            const response = await fetch("api/notes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, author, content })
            });
            const result = await response.json()
            if (result.success) {
                setNotes([result.data, ...notes])
                toast.success("Note Created Successfully")
                setTitle("");
                setAuthor("");
                setContent("");

            }
            setLoading(false)
        }
        catch (error) {
            toast.error("Error while creating note")
            setLoading(false)
        }
    }
    const deleteNote = async (id) => {
        try {
            const response = await fetch(`api/notes/${id}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" }
            });
            const result = await response.json()
            if (result.success) {
                setNotes(notes.filter(note => note._id !== id))
                toast.success("Note Deleted Successfully")
            }
        }
        catch (error) {
            toast.error("Error while deleting note")
        }
    }

    const cancelEdit = () => {
        setEditId(null)
        setEditTitle("")
        setEditAuthor("")
        setEditContent("")
    }
    const startEdit = (note) => {
        setEditId(note._id)
        setEditTitle(note.title)
        setEditAuthor(note.author)
        setEditContent(note.content)
    }
    const updateNote = async (id) => {
        setLoading(true)
        try {
            const response = await fetch(`/api/notes/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: editTitle, author: editAuthor, content: editContent })
            });
            const result = await response.json();
            if (result.success) {
                setNotes(notes.map(note => (note._id === id ? result.data : note)))
                toast.success("Note Updated Successfully")
                setEditId(null)
                setEditTitle("")
                setEditAuthor("")
                setEditContent("")
            }
            setLoading(false)
        } catch (error) {
            toast.error("Error while updating note")
        }

    }
    return (
        <div className='flex p-4 gap-6 justify-start w-screen' >
            <form onSubmit={createNote} className='shadow-lg bg-black text-white font-semibold flex flex-col border rounded-2xl mt-10 m-2 justify-center items-center w-100 p-4'>
                <h2 className='text-2xl m-3 font-bold'>Create New Notes</h2>
                <div className='flex items-center mt-2 p-2 ml-1'>
                    <label htmlFor="booktitle" className='w-24'>Title:</label>
                    <input type="text" value={title} onChange={(e) => {
                        setTitle(e.target.value)
                    }} placeholder='Enter Book Title' id='booktitle' className='border rounded-lg p-2 w-50' />
                </div>
                <div className='flex items-center mt-2 p-2 ml-1'>
                    <label htmlFor="bookAuthor" className='w-24'>Author:</label>
                    <input type="text" placeholder='Enter Book Author' value={author} onChange={(e) => { setAuthor(e.target.value) }} id='bookAuthor' className='border rounded-lg p-2 w-50' />
                </div>
                <div className='flex items-start mt-4 mr-3 p-2 ml-4'>
                    <label htmlFor="bookContent" className='w-24'>Content:</label>
                    <textarea placeholder='Enter Book Content' id='bookContent' value={content} onChange={(e) => { setContent(e.target.value) }} className='border rounded-lg p-3 w-50' />
                </div>
                <button type='submit' disabled={loading} className='disabled:opacity-50 font-bold flex justify-center w-auto mt-6 px-6 py-2 border rounded-2xl mb-2'>{loading ? "creating" : "Create Note"}</button>
            </form>

            <div className='space-y-4 mt-4 text-center  flex flex-col bg-black text-white font-semibold border rounded-2xl p-4'>
                <h2 className='text-xl font-semibold'>Your Notes ({notes.length})</h2>
                <div className='space-y-2 mt-1 text-center mx-auto flex flex-wrap gap-3 justify-center p-4'>{
                    notes.length === 0 ? (<p>No Notes Found</p>) : (
                        notes.map((note) => (
                            <div key={note._id} className='border rounded-lg p-4 shadow-md w-120 '>
                                {
                                    editId === note._id ? (<>
                                        <div className='space-y-4 flex flex-col rounded-sm justify-center items-center  p-2'>
                                            <div className='flex items-center mt-2 p-2 ml-1'>
                                                <label htmlFor='editTitle' className='w-24'>Title:</label>
                                                <input type='text' value={editTitle} className='border rounded-lg p-1' onChange={(e) => setEditTitle(e.target.value)} />
                                            </div>

                                            <div className='flex items-center mt-2 p-2 ml-1'><label htmlFor='editAuthor' className='w-24'>Author:</label>
                                                <input type='text' value={editAuthor} className='border rounded-lg p-1' onChange={(e) => setEditAuthor(e.target.value)} />
                                            </div>

                                            <div className='flex items-center mt-2 p-2 ml-1'>
                                                <label htmlFor='editContent' className='w-24'>Content:</label>

                                                <textarea value={editContent} className='border rounded-lg p-1' onChange={(e) => setEditContent(e.target.value)} />

                                            </div>
                                            <div>
                                                <button onClick={() => updateNote(note._id)} className='mt-4 px-4 py-2 bg-green-500 text-white rounded-lg'>{loading ? "Updating" : "Update"}</button>
                                                <button onClick={cancelEdit} className='mt-4 ml-2 px-4 py-2 bg-gray-500 text-white rounded-lg'>Cancel</button>
                                            </div>
                                        </div>
                                    </>) : (
                                        <>
                                            <h3 className='text-lg font-bold'>{note.title}</h3>
                                            <p className='text-gray-600'>By {note.author}</p>
                                            <p className='mt-2'>{note.content}</p>
                                            <p className='text-sm text-gray-500'>Created: {formatDate(note.createdAt)}</p>
                                            <p className='text-sm text-gray-500'>Updated: {formatDate(note.updatedAt)}</p>
                                            <button onClick={() => deleteNote(note._id)} className='mt-4 px-4 py-2 bg-red-500 text-white rounded-lg'>Delete</button>
                                            <button className='mt-4 ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg' onClick={() => {
                                                startEdit(note)
                                                setLoading(false)
                                            }}>Edit</button>
                                        </>
                                    )
                                }
                            </div>
                        ))
                    )
                }
                </div>

            </div>
        </div>
    )
}


export default NotesClient
