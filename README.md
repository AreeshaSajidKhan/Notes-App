📝 Notes App (React)

A clean and responsive Notes Application built using React. This app allows users to add, edit, delete, and manage notes efficiently with data persistence using localStorage.

🚀 Features

➕ Add Notes
Create new notes using a textarea input. Empty notes are not allowed.

✏️ Edit Notes
Edit notes inline with automatic focus on the edit field.

🗑️ Delete Notes
Delete notes with a confirmation prompt to avoid accidental removal.

💾 Persistent Storage
Notes are saved in localStorage so data remains after page refresh.

🔍 Search Notes
Filter notes instantly using a search input.

↕️ Sort Notes
Sort notes by newest or oldest updated time.

🌙 Dark / Light Mode
Toggle between dark and light themes for better usability.

⏱️ Timestamps & Character Count
Each note displays creation/update time and character length.

🛠️ Technologies Used
React (Functional Components)
React Hooks:
useState – state management
useEffect – side effects (localStorage, focus, theme)
useRef – input focus handling
useMemo – optimized filtering & sorting
CSS – custom styling with CSS variables
localStorage – data persistence

⚙️ How It Works

Notes are stored in React state using useState.
On app load, saved notes are retrieved from localStorage.
Any change to notes updates localStorage automatically.
useRef is used to focus the input field when adding or editing notes.
Notes are filtered and sorted using useMemo for better performance.
CSS variables handle light and dark theme switching.

▶️ How to Run the Project

Download or clone the repository
Install dependencies:
npm install
Start the development server:
npm start

👩‍💻 Author
Areesha Sajid Khan
