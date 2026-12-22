import NoteCard from "./NoteCard"

export default function Notes(props) {

  const filteredNotes = props.notes.filter(note =>
    note.noteTitle.toLowerCase().includes(props.onSearch.trim().toLowerCase()) ||
    note.contentPreview.toLowerCase().includes(props.onSearch.trim().toLowerCase())
)

    const noteElements = filteredNotes.map(note =>
        <NoteCard
        key={note.id}
        id={note.id}
        category={note.category}
        noteTitle = {note.noteTitle}
        contentPreview= {note.contentPreview}
        date={note.date}
        onDelete={props.onDelete}
        onEdit={props.onEdit}
        onArchive={props.onArchive}
        onPin={props.onPin}
        onTrash={props.onTrash}
        note={note}
        onChangeView={props.onViewChange}
        onOpen={props.onOpen}


        />
    )

    function notesLength() {
    if (props.notes.length === 1) {
        return `${props.notes.length} note`
    } else {
        return `${props.notes.length} notes`
    }
}
    return(
        <section className="notes">
            <p className="space">Your workspace</p>
            <div className="note-heading">
                {props.notes.length > 0 && (
    <>
        <h2>All Notes</h2>
        <p>{notesLength()}</p>
    </>
)}
            </div>
            <div className="note-list">
                {noteElements}
            </div>
        </section>
    )
}
