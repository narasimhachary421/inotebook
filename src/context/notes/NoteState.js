import React, { useState } from "react";
import noteContext from "./notecontext"; 

const NoteState = (props) => {
  const notesInitial=[
  {
    "_id": "671d0a1a1a00000000000001",
    "user": "671d09aa1a00000000000011",
    "title": "Meeting Notes",
    "description": "Discuss project goals and deadlines.",
    "tag": "work",
    "date": "2025-10-31T10:00:00.000Z",
    "__v": 0
  },
  {
    "_id": "671d0a1a1a00000000000002",
    "user": "671d09aa1a00000000000012",
    "title": "Grocery List",
    "description": "Buy milk, bread, eggs, and fruits.",
    "tag": "personal",
    "date": "2025-10-31T11:00:00.000Z",
    "__v": 0
  },
  {
    "_id": "671d0a1a1a00000000000003",
    "user": "671d09aa1a00000000000013",
    "title": "Study Schedule",
    "description": "Prepare React and Node.js for interview.",
    "tag": "education",
    "date": "2025-10-31T12:00:00.000Z",
    "__v": 0
  }
];
const [notes,setNotes]=useState(notesInitial);
  return (
    <noteContext.Provider value={{notes, setNotes}}>
      {props.children}
    </noteContext.Provider>
  );
};

export default NoteState;
