import { changeDir } from './direction.js';
import { now } from './date.js';
import { showNotes } from './local.js';
import { addNoteCardConfirm } from './local.js';
import { deleteNote } from './delete.js';

const addNoteCardTitleInput = document.querySelector('.add-note-card_title');
const addNoteCardContentInput = document.querySelector('.add-note-card_content');
const addNoteCardSpan = document.querySelector('.add-note-card_span');

const addNoteCard = document.querySelector('.add-note-card');
const addNewNoteBtn = document.querySelector('.add-note-btn');

const addNoteCardConfirmBtn = document.querySelector('.add-note-card_btn');

addNewNoteBtn.addEventListener('click', () => {
    addNoteCard.classList.add('show-add-note-card');
    addNoteCardSpan.innerHTML = now();
})

showNotes();

addNoteCardConfirmBtn.addEventListener('click', addNoteCardConfirm);

function closeOrSave() {
    if (addNoteCardTitleInput.value == '' && addNoteCardContentInput.value == '') {
        addNoteCardConfirmBtn.innerHTML = '×';
    } else {
        addNoteCardConfirmBtn.innerHTML = '✓';
    }
}

addNoteCardTitleInput.addEventListener('input', () => {
    changeDir(addNoteCardTitleInput, 'title-center', 'value');
    closeOrSave();
})

addNoteCardContentInput.addEventListener('input', () => {
    changeDir(addNoteCardContentInput, 'content-rtl', 'value');
    closeOrSave();
})

deleteNote();
//esn