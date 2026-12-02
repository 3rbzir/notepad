import { closeAddNoteCard } from './local.js';
import { now } from './date.js';

const addNoteCardTitleInput = document.querySelector('.add-note-card_title');
const addNoteCardContentInput = document.querySelector('.add-note-card_content');
const addNoteCardSpan = document.querySelector('.add-note-card_span');
const addNoteCard = document.querySelector('.add-note-card');

export function deleteNote() {
    const notes = document.querySelectorAll('.note');
    
    notes.forEach(note => {
        note.addEventListener('click', event => {
            if (event.target.classList.contains('delete-note')) {
                
                let clickedNoteTime = note.querySelector('.note-time');
                let cards = JSON.parse(localStorage.getItem('cards'));
                let noteIndex = cards.noteTime.indexOf(clickedNoteTime.innerHTML);
                
                cards.noteTime.splice(noteIndex, 1);
                cards.noteTitle.splice(noteIndex, 1);
                cards.noteContent.splice(noteIndex, 1);
                
                localStorage.setItem('cards', JSON.stringify(cards));
                event.target.closest('.note').remove();
            } else {
                addNoteCard.classList.add('show-add-note-card');
                addNoteCardSpan.innerHTML = now();
                
                let clickedNoteTime = note.querySelector('.note-time');
                let cards = JSON.parse(localStorage.getItem('cards'));
                let noteIndex = cards.noteTime.indexOf(clickedNoteTime.innerHTML);
                
                addNoteCardTitleInput.value = cards.noteTitle[noteIndex];
                addNoteCardContentInput.value = cards.noteContent[noteIndex];
                
                cards.noteTime.splice(noteIndex, 1);
                cards.noteTitle.splice(noteIndex, 1);
                cards.noteContent.splice(noteIndex, 1);
                
                localStorage.setItem('cards', JSON.stringify(cards));
                event.target.closest('.note').remove();
            }
        })
    })
}

//Esn