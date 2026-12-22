export default function Header(props) {
    return (

         <header>
             <button
                className="theme-toggle"
               onClick={props.onToggleTheme}
               aria-label={props.isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                     >
                {props.isDarkMode ? "☀️" : "🌙"}
                </button>
            <div className="branding">
                <span className="logo">N</span>

                <div className="intro">
                    <h1>NoteVault</h1>
                    <p>Your thoughts, organised</p>
                </div>
            </div>

            <input
                placeholder="Search your notes......"
                type="search"
                value={props.search}
                onChange={(event)=> props.onChange(event.target.value)}
            />

            <button type="button" onClick={props.onNewNote}> + New Note</button>

        </header>



    )
}
