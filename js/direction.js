'use strict';

export function changeDir(input, elementAfterClass, typeOfValue) {
    const value = input[typeOfValue].trim();
    
    if (/^[\u0600-\u06FF]/i.test(value)) {
        input.classList.add(elementAfterClass);
    } else {
        input.classList.remove(elementAfterClass);
    }
}

export function controlNoteDir() {
    let noteContent = document.querySelectorAll('.pre');
    for (let content of noteContent) {
        changeDir(content, 'dir-rtl', 'innerHTML');
    }
    
    let noteTitle = document.querySelectorAll('.note-h2');
    for (let title of noteTitle) {
        changeDir(title, 'dir-rtl', 'innerHTML');
    }
}

window.addEventListener('load', controlNoteDir);