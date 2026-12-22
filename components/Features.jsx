import {useEffect} from 'react'


export default function Features(props) {


    return (
        <section className="features">
            <button
                className={props.currentView === "notes" ? "active" : ""}
                onClick={() => {
                    props.onViewChange("notes")
                    props.setShow(false)
                    props.setEdit(null)
                    props.selected(null)
                }}
            >
                All Notes
            </button>

            <button
                className={props.currentView === "pinned" ? "active" : ""}
                onClick={() => {
                    props.onViewChange("pinned")
                    props.setShow(false)
                    props.setEdit(null)
                    props.selected(null)
                }}
            >
                Pinned
            </button>

            <button
                className={props.currentView === "archive" ? "active" : ""}
                onClick={() => {
                    props.onViewChange("archive")
                    props.setShow(false)
                    props.setEdit(null)
                    props.selected(null)
                }}
            >
                Archive
            </button>

            <button
                className={props.currentView === "trash" ? "active" : ""}
                onClick={() => {
                    props.onViewChange("trash")
                    props.setShow(false)
                    props.setEdit(null)
                    props.selected(null)
                }}
            >
                Trash
            </button>
        </section>
    )
}
