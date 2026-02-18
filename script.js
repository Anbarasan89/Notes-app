const pages = document.querySelectorAll(".page");

const homePage = document.getElementById("homePage");
const notesPage = document.getElementById("notesPage");
const noteViewPage = document.getElementById("noteViewPage");
const trashPage = document.getElementById("trashPage");

const noteTitleInput = document.getElementById("noteTitleInput");
const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");

const viewNotesBtn = document.getElementById("viewNotesBtn");
const viewTrashBtn = document.getElementById("viewTrashBtn");

const backFromNotes = document.getElementById("backFromNotes");
const backFromView = document.getElementById("backFromView");
const backFromTrash = document.getElementById("backFromTrash");

const notesContainer = document.getElementById("notesContainer");
const trashContainer = document.getElementById("trashContainer");

const editNoteBtn = document.getElementById("editNoteBtn");
const deleteNoteBtn = document.getElementById("deleteNoteBtn");

const viewTitle = document.getElementById("viewTitle");
const viewContent = document.getElementById("viewContent");

const notification = document.getElementById("notification");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let trash = JSON.parse(localStorage.getItem("trash")) || [];
let currentNoteIndex = null;

/* ---------- Helpers ---------- */

function showNotification(message) {
  notification.innerText = message;
  notification.style.display = "block";
  setTimeout(() => notification.style.display = "none", 2000);
}

function updateStorage() {
  localStorage.setItem("notes", JSON.stringify(notes));
  localStorage.setItem("trash", JSON.stringify(trash));
}

function showPage(page) {
  pages.forEach(p => p.classList.remove("active"));
  page.classList.add("active");
}

/* ---------- CREATE ---------- */

saveBtn.addEventListener("click", () => {
  const title = noteTitleInput.value.trim();
  const content = noteInput.value.trim();

  if (!title || !content) return;

  notes.push({ title, content });
  updateStorage();

  noteTitleInput.value = "";
  noteInput.value = "";

  showNotification("Note saved");
});

/* ---------- RENDER NOTES ---------- */

function renderNotes() {
  notesContainer.innerHTML = "";

  if (notes.length === 0) {
    notesContainer.innerHTML = `<div class="empty-message">No notes available</div>`;
    return;
  }

  notes.forEach((note, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `<h3>${note.title}</h3>`;
    card.addEventListener("click", () => openNote(index));
    notesContainer.appendChild(card);
  });
}

/* ---------- OPEN NOTE ---------- */

function openNote(index) {
  currentNoteIndex = index;
  viewTitle.value = notes[index].title;
  viewContent.value = notes[index].content;

  viewTitle.disabled = true;
  viewContent.disabled = true;
  editNoteBtn.innerText = "Edit";

  showPage(noteViewPage);
}

/* ---------- EDIT TITLE + CONTENT ---------- */

editNoteBtn.addEventListener("click", () => {

  if (editNoteBtn.innerText === "Edit") {
    viewTitle.disabled = false;
    viewContent.disabled = false;
    editNoteBtn.innerText = "Save Changes";
  } else {

    const updatedTitle = viewTitle.value.trim();
    const updatedContent = viewContent.value.trim();

    if (!updatedTitle || !updatedContent) return;

    notes[currentNoteIndex].title = updatedTitle;
    notes[currentNoteIndex].content = updatedContent;

    updateStorage();

    viewTitle.disabled = true;
    viewContent.disabled = true;
    editNoteBtn.innerText = "Edit";

    showNotification("Note updated");
  }
});

/* ---------- DELETE ---------- */

deleteNoteBtn.addEventListener("click", () => {
  trash.push(notes[currentNoteIndex]);
  notes.splice(currentNoteIndex, 1);

  updateStorage();

  showNotification("Note moved to recycle bin");
  showPage(notesPage);
  renderNotes();
});

/* ---------- TRASH ---------- */

function renderTrash() {
  trashContainer.innerHTML = "";

  if (trash.length === 0) {
    trashContainer.innerHTML = `<div class="empty-message">No notes in recycle bin</div>`;
    return;
  }

  trash.forEach(note => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `<h3>${note.title}</h3>`;
    trashContainer.appendChild(card);
  });
}

/* ---------- Navigation ---------- */

viewNotesBtn.addEventListener("click", () => {
  renderNotes();
  showPage(notesPage);
});

viewTrashBtn.addEventListener("click", () => {
  renderTrash();
  showPage(trashPage);
});

backFromNotes.addEventListener("click", () => showPage(homePage));
backFromView.addEventListener("click", () => showPage(notesPage));
backFromTrash.addEventListener("click", () => showPage(notesPage));
