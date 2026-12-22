export default function NoteForm(props) {

    function handleSubmit(event) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const title = formData.get("title")
        const content = formData.get("content")

        props.onSave({ title, content })
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="title"
                placeholder="Note title"
                className="title"
                defaultValue={props.note?.noteTitle || ""}
            />

            <textarea
                name="content"
                placeholder="Write your note..."
                defaultValue={props.note?.contentPreview || "" }
            />

            <button type="submit">Save Note</button>
        </form>
    )
}
