
export default function FullNote(props) {
    return (
        <article className="full-note">

            <div className="full-note-header">
                <p>{props.note.date}</p>
            </div>

            <div className="full-note-content">
                <h2>{props.note.noteTitle}</h2>
                <p>{props.note.contentPreview}</p>
            </div>

            <div className="full-note-actions">
                <button onClick={() => props.onEdit(props.note.id)}>
                    Edit
                </button>
            </div>

        </article>
    )
}

