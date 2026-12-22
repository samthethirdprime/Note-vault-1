
import Header from '../components/Header.jsx'
import Notes from '../components/Notes.jsx'
import NoteForm from '../components/NoteForm.jsx'
import Features from '../components/Features.jsx'
import FullNote from '../components/FullNote.jsx'

import './App.css'
import { useState, useEffect } from 'react'

export default function App() {

   // Retrieve previously saved notes from localStorage
    const storedNotes = JSON.parse(localStorage.getItem("notes"))
    const featureStatus = JSON.parse(localStorage.getItem("featureStatus"))
    const mode = JSON.parse(localStorage.getItem("mode"))

    // Application state
    const [notes, setNotes] = useState(storedNotes || [])
    const [showNoteForm, setShowNoteForm] = useState(false)
    const [search, setSearch] = useState("")
    const [isDarkMode, setIsDarkMode] = useState(mode || false)
    const [editNote, setEditNote] = useState(null)
    const [selectedNote, setSelectedNote] = useState(null)
    const [currentView, setCurrentView] = useState(featureStatus || "notes")



    // Open the note form when creating a new note
    function handleNoteForm() {
        setShowNoteForm(true)
    }


    // Toggle between light and dark themes
    function toggleTheme() {
        setIsDarkMode(prevMode => !prevMode)
    }


    // Generate the current date and time for a new note
    function date() {
        return new Date().toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        })
    }


    // Save a new note or update an existing note
    function handleSavedNotes(newNote) {

        // Prevent saving a completely empty note
        if (!newNote.title.trim() && !newNote.content.trim()) {
            return
        }

        // CREATE: Add a new note if no note is currently being edited
        if (editNote === null) {

            setNotes(prevNotes => [
                ...prevNotes,
                {
                    id: crypto.randomUUID(),

                    date: date(),
                    noteTitle: newNote.title,
                    contentPreview: newNote.content,
                    isArchived: false,
                    isTrash: false,
                    isPinned: false
                }
            ])

        } else {

            // UPDATE: Find the matching note and replace its content
            setNotes(prevNotes =>
                prevNotes.map(note =>
                    note.id === editNote.id
                        ? {
                            ...note,
                            noteTitle: newNote.title,
                            contentPreview: newNote.content
                        }
                        : note
                )
            )
        }

        // Close the form and clear the selected note
        setShowNoteForm(false)
        setEditNote(null)
    }

  console.log(notes.map(note => ({
    title: note.noteTitle,
    pinned: note.isPinned,
    trashed: note.isTrash,
    archived: note.isArchived
  })))


    // Delete a note using its ID
    function handleDelete(id) {
        setNotes(prevNotes =>
            prevNotes.filter(note =>
                note.id !== id
            )
        )
    }


    // Find the selected note and open it in edit mode
    function edit(id) {
        const editedNotes = notes.find(note =>
            note.id === id
        )

        setEditNote(editedNotes)
        setShowNoteForm(true)
        setSelectedNote(null)
    }


    // Update the search state when the search input changes
    function handleSearch(value) {
        setSearch(value)
    }
    //functions to archive, trash and pin
    function handleArchive(id) {
      setNotes(prevNotes=>
        prevNotes.map(note=>
          note.id===id ? {...note, isArchived: !note.isArchived} : note
        )
      )
    }

    function handlePin(id) {
      setNotes(prevNotes =>
        prevNotes.map(note=>
          note.id===id ? {...note, isPinned:!note.isPinned} : note
        )
      )
    }

    function handleTrash(id) {
      setNotes(prevNotes =>
        prevNotes.map(note =>
          note.id === id ? {...note, isTrash:!note.isTrash} : note
        )
      )
    }

    // selection feature implementation derived data

    const activeNotes = notes.filter(note=>
      !note.isArchived && !note.isTrash
    )

    const archivedNotes = notes.filter(note=>
      note.isArchived && !note.isTrash
    )
    const trashedNotes = notes.filter(note=>
      note.isTrash
    )
    const pinnedNotes = notes.filter(note=>
      note.isPinned && !note.isArchived && !note.isTrash
    )

    function visibleNotes () {
      if(currentView === "notes") {
        return activeNotes
      } else if(currentView === "archive") {
        return archivedNotes
      } else if(currentView === "trash") {
        return trashedNotes
      } else if (currentView === "pinned") {
        return pinnedNotes
      } else {
        return activeNotes
      }
    }

  //handle notes opened to read

  function handleOpen(id) {
    const openNotes= notes.find(note=>
      note.id===id
    )
    setSelectedNote(openNotes)
  }

    // Keep localStorage synchronized whenever notes change
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])

// keep track of feature button clicked whenever we refresh
    useEffect(() => {
    localStorage.setItem("featureStatus", JSON.stringify(currentView))
}, [currentView])

//keep track of dark and light mode
useEffect(()=> {
  localStorage.setItem("mode", JSON.stringify(isDarkMode))
})


    // Render the application
   return (
    <div className={isDarkMode ? "app dark" : "app"}>

        {/* Application header */}
        <Header
            onNewNote={handleNoteForm}
            onChange={handleSearch}
            search={search}
            onToggleTheme={toggleTheme}
            isDarkMode={isDarkMode}
        />

        <div className="main-layout">

            {/* Sidebar navigation */}
            <Features
                currentView={currentView}
                onViewChange={setCurrentView}
                setShow={setShowNoteForm}
                setEdit={setEditNote}
                selected={setSelectedNote}
            />

            {/* Main content */}
            <main className="content-area">

               {showNoteForm ? (
    <NoteForm
        onSave={handleSavedNotes}
        note={editNote}
    />
) : selectedNote ? (
    <FullNote
        note={selectedNote}
        onEdit={edit}
    />
) : (
    <Notes
        onEdit={edit}
        notes={visibleNotes()}
        onDelete={handleDelete}
        onSearch={search}
        onArchive={handleArchive}
        onPin={handlePin}
        onTrash={handleTrash}
        onViewChange={setCurrentView}
        onOpen={handleOpen}
    />
)}

            </main>
        </div>
    </div>
)
}

