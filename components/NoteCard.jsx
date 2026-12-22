
import { useState } from 'react'

export default function NoteCard(props) {

    const [showMenu, setShowMenu] = useState(false)

    return (
        <article
            className="note-card"
            onClick={() => props.onOpen(props.id)}
        >

            <div className="note-card-header">

                <p>{props.date}</p>

                <button
                    onClick={(event) => {
                        event.stopPropagation()
                        props.onPin(props.id)
                        props.onChangeView(
                            props.note.isPinned ? "notes" : "pinned"
                        )
                    }}
                    className="pin"
                >
                    {props.note.isPinned ? "📌 Unpin" : "📌 Pin"}
                </button>

            </div>


            <div className="note-card-content">
                <h3>{props.noteTitle}</h3>
                <p>{props.contentPreview}</p>
            </div>


            <div className="note-card-actions">

                <button
                    className="edit"
                    onClick={(event) => {
                        event.stopPropagation()
                        props.onEdit(props.id)
                    }}
                >
                    Edit
                </button>


                <div className="action-menu">

                    <button
                        className="more"
                        onClick={(event) => {
                            event.stopPropagation()
                            setShowMenu(prev => !prev)
                        }}
                    >
                        ⋮
                    </button>


                    {showMenu && (
                        <div className="dropdown-menu">

                            <button
                                onClick={(event) => {
                                    event.stopPropagation()
                                    props.onArchive(props.id)
                                    setShowMenu(false)
                                    props.onChangeView(
                                        props.note.isArchived ? "notes" : "archive"
                                    )
                                }}
                            >
                                {props.note.isArchived ? "UnArchive" : "Archive"}
                            </button>


                            <button
                                onClick={(event) => {
                                    event.stopPropagation()
                                    props.onTrash(props.id)
                                    setShowMenu(false)
                                    props.onChangeView(
                                        props.note.isTrash ? "notes" : "trash"
                                    )
                                }}
                            >
                                {props.note.isTrash ? "Restore" : "Move to Trash"}
                            </button>


                            <button
                                onClick={(event) => {
                                    event.stopPropagation()
                                    props.onDelete(props.id)
                                }}
                            >
                                Delete
                            </button>

                        </div>
                    )}

                </div>

            </div>

        </article>
    )
}

