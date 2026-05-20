let notes=[]
let editingNoteID=null

function saveNote(){
    event.preventDefault()
    let title= document.querySelector('#noteTitle').value.trim();
    let content = document.querySelector('#noteContent').value.trim();
if(editingNoteID){
    //update exisiting note
    const noteIndex = notes.findIndex(note => note.id === editingNoteID)
    notes[noteIndex]={
        ...notes[noteIndex],
        title:title,
        content:content
    }
}
else{



    notes.unshift({
        id: generateId(),
        title:title,
        content: content
    })
    }
closeNoteDialog()
saveNotes()
renderNotes()
}
function generateId(){
    return Date.now().toString()
}
function saveNotes(){
    localStorage.setItem("quickNotes",JSON.stringify(notes))
}

function openNoteDialog(noteId = null){
    let dialog = document.querySelector("#noteDialog")
    let noteTitle = document.querySelector("#noteTitle")
    let noteContent = document.querySelector("#noteContent")

    if(noteId){
        //editnode
        const noteToEdit = notes.find(note =>note.id === noteId)
        editingNoteID=noteId
        document.getElementById('dialogTitle').textContent='Edit Node'
        noteTitle.value = noteToEdit.title
        noteContent.value= noteToEdit.content
    }
    else{
        //add node
        editingNoteID=null
        document.getElementById('dialogTitle').textContent="Add New Note"

        noteTitle.value = ""
        noteContent.value = ""
    }

    dialog.showModal()
    noteTitle.focus()
}


function closeNoteDialog(){
    document.getElementById('noteDialog').close()
}

function deleteNote(noteID){
    notes=notes.filter(note => note.id !=noteID)
    saveNotes()
    renderNotes()
}

function renderNotes(){
    const noteContainer = document.querySelector('#notesContainer')
    noteContainer.className= "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6"
    if(notes.length === 0){

        noteContainer.innerHTML= `
    <div class="empty-state text-black dark:text-white">
            <h2>No notes yet.</h2>
            <p>Create your first note to get started!</p>
            <button class="add-not-btn bg-violet-500 hover:bg-violet-700 text-white px-2 rounded-sm font-semibold" onclick="openNoteDialog()">+Add Your First Note</button>
        </div>`
        return;
    }

    noteContainer.innerHTML=notes.map(note =>
        `
        <div class="note-card relative group bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-zinc-700 hover:shadow-lg transition-all duration-200 flex flex-col justify-between min-h-[150px]">
        <div>
          
        <h3 class="note-title text-lg font-bold text-gray-800 dark:text-zinc-100 mb-2 break-words">${note.title}</h3>
            <p class="note-content text-gray-600 dark:text-zinc-400 text-sm whitespace-pre-line break-words">${note.content}</p>
        </div>

        <div class="opacity-0 mt-3 group-hover:opacity-100 transition-opacity duration-200 absolute top-3 right-3 flex gap-2 bg-white dark:bg-zinc-800 pl-2 rounded-lg">
        <button class="edit-btn p-1 bg-gray-500 hover:bg-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 rounded-sm transition-colors"
        onclick="openNoteDialog('${note.id}')">✒️</button>
        <button class="delete-btn p-1 bg-gray-500 hover:bg-red-600 dark:bg-zinc-400 dark:hover:bg-red-400 rounded-sm transition-colors" 
        onclick="deleteNote('${note.id}')">✖️</button>
        </div>

        </div> 
        `).join("")
    
    
}

function loadNotes(){
    const savedNotes = localStorage.getItem('quickNotes')
    return savedNotes ? JSON.parse(savedNotes) : []
}
function toggleTheme()
{
    const isDark = document.documentElement.classList.toggle('dark');
    const themeBtn = document.getElementById('themeToggleBtn');
    
    themeBtn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}


document.addEventListener('DOMContentLoaded',function(){
    notes=loadNotes()
    renderNotes()

    // Check localStorage for a saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const themeBtn = document.getElementById('themeToggleBtn');

    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
        if (themeBtn) themeBtn.textContent = '☀️';
    } else {
        document.documentElement.classList.remove('dark');
        if (themeBtn) themeBtn.textContent = '🌙';
    }


document.querySelector('#noteForm').addEventListener('submit',saveNote)
document.getElementById('themeToggleBtn').addEventListener("click",toggleTheme)


document.querySelector("#noteDialog").addEventListener('click',function(event){
    if(event.target === this){
        closeNoteDialog()
    }
})
})
