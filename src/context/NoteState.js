import NoteContext from "./notecontext";
import { useState } from "react";

const NoteState = (props) => {
  const host = "http://localhost:5000"
  const notesInitial = []
  const [notes, setNotes] = useState(notesInitial)

  // Get all Notes
  const getNotes = async () => {
    // API Call 
    const token = localStorage.getItem('token');
    const response = await fetch(`${host}/api/notes/fetchallnotes`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': token ? token : ''
      }
    });
    const json = await response.json();
    // Ensure notes is an array before setting state
    if (response.ok && Array.isArray(json)) {
      setNotes(json);
    } else {
      // If API returned an error or unexpected shape, keep notes as an empty array
      console.error('getNotes: unexpected response', json);
      setNotes([]);
    }
  }

  // Add a Note
  const addNote = async (title, description, tag) => {
    // TODO: API Call
    // API Call 
    const token = localStorage.getItem('token');
    const response = await fetch(`${host}/api/notes/addnote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': token ? token : ''
      },
      body: JSON.stringify({title, description, tag})
    });

    const note = await response.json();
    if (response.ok) {
      setNotes(notes.concat(note));
    } else {
      console.error('addNote failed', note);
    }
  }

  // Delete a Note
  const deleteNote = async (id) => {
    // API Call
    const token = localStorage.getItem('token');
    const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': token ? token : ''
      }
    });
    const json = await response.json();
    if (response.ok) {
      const newNotes = notes.filter((note) => { return note._id !== id })
      setNotes(newNotes)
    } else {
      console.error('deleteNote failed', json);
    }
  }

  // Edit a Note
  const editNote = async (id, title, description, tag) => {
    // API Call 
    const token = localStorage.getItem('token');
    const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': token ? token : ''
      },
      body: JSON.stringify({title, description, tag})
    });
    const result = await response.json();
    if (!response.ok) {
      console.error('editNote failed', result);
    }

    let newNotes = JSON.parse(JSON.stringify(notes))
    // Logic to edit in client
    for (let index = 0; index < newNotes.length; index++) {
      const element = newNotes[index];
      if (element._id === id) {
        newNotes[index].title = title;
        newNotes[index].description = description;
        newNotes[index].tag = tag; 
        break; 
      }
    }  
    setNotes(newNotes);
  }

  return (
    <NoteContext.Provider value={{ notes, addNote, deleteNote, editNote, getNotes }}>
      {props.children}
    </NoteContext.Provider>
  )

}
export default NoteState;