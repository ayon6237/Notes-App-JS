const notesContainer = document.querySelector('.notes');
const create_note = document.querySelector('.btn');

const showNotes = () => {
    notesContainer.innerHTML = localStorage.getItem('notes') || "";
}
showNotes();

const updateStorage = () => {
    localStorage.setItem('notes', notesContainer.innerHTML);
}

create_note.addEventListener('click', () => {
    const p = document.createElement('p');
    p.className = "input-box";
    p.contentEditable = true;

    const img = document.createElement('img');
    img.src = "./image/R.png";
    img.id = "delete";

    p.appendChild(img);
    notesContainer.appendChild(p);

    updateStorage();
});

notesContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'IMG') {
        e.target.parentElement.remove();
        updateStorage();
    }
});

notesContainer.addEventListener('keyup', (e) => {
    if (e.target.classList.contains('input-box')) {
        updateStorage();
    }
});
