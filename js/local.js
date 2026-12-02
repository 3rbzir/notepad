import { controlNoteDir } from './direction.js';
import { deleteNote } from './delete.js';

export function checkLocal() {
    let local = JSON.parse(localStorage.getItem('cards'));
    return local;
}

const notesArea = document.querySelector('.notes-area');
const addNoteCard = document.querySelector('.add-note-card');

const addNoteCardTitleInput = document.querySelector('.add-note-card_title');
const addNoteCardContentInput = document.querySelector('.add-note-card_content');
const addNoteCardSpan = document.querySelector('.add-note-card_span');

export function showNotes() {
    let cards = JSON.parse(localStorage.getItem('cards'));
    
    if (checkLocal() == null || checkLocal().noteTime.length == 0) {
        notesArea.innerHTML = '✋😀';
    } else {
        for (let i = 0; i < cards.noteTime.length; i++) {
            notesArea.innerHTML += `<article class="note">
            <span class="note-time">${cards.noteTime[i]}</span>
            <h2 class="note-h2">${cards.noteTitle[i]}</h2>
            <pre class="pre">${cards.noteContent[i]}</pre>
            <button class="delete-note">×</button>
            </article>`;
        }
        controlNoteDir();
    }
}

export function closeAddNoteCard(ms) {
    setTimeout(() => {
        addNoteCard.classList.remove('show-add-note-card');
        addNoteCardTitleInput.value = '';
        addNoteCardContentInput.value = '';
    }, ms)
}

export function addNoteCardConfirm() {
    
    if (addNoteCardTitleInput.value == '' && addNoteCardContentInput.value == '') {
        closeAddNoteCard(100);
    } else {
        if (checkLocal() == null) {
            let cards = {
                noteTitle: [],
                noteContent: [],
                noteTime: []
            };
            
            cards.noteTitle.push(addNoteCardTitleInput.value);
            cards.noteContent.push(addNoteCardContentInput.value);
            cards.noteTime.push(addNoteCardSpan.innerHTML);
            
            localStorage.setItem('cards', JSON.stringify(cards));
            
            closeAddNoteCard(100);
            
            notesArea.innerHTML = '';
            showNotes();
            
            deleteNote();
        } else {
            let cards = JSON.parse(localStorage.getItem('cards'));
            
            cards.noteTitle.push(addNoteCardTitleInput.value);
            cards.noteContent.push(addNoteCardContentInput.value);
            cards.noteTime.push(addNoteCardSpan.innerHTML);
            
            localStorage.setItem('cards', JSON.stringify(cards));
            
            closeAddNoteCard(100);
            
            notesArea.innerHTML = '';
            showNotes();
            
            deleteNote();
        }
    }
}