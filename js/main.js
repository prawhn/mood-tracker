document.addEventListener('DOMContentLoaded', function() {
    const moodButtons = document.querySelectorAll('.mood-btn');
    const logButton = document.querySelector('.log-btn');
    const noteInput = document.getElementById('note-input');
    const moodOptionsDiv = document.querySelector('.mood-options');

moodButtons.forEach(function(button) {
       button.addEventListener('click', function() {
            moodButtons.forEach(function(btn) {
            btn.classList.remove('selected');
        });
        button.classList.add('selected');
        moodOptionsDiv.classList.add('has-selection'); 
    });
        });

logButton.addEventListener('click', function() {
    const selectedButton = document.querySelector('.mood-btn.selected');
    
    if (!selectedButton) {
        console.log('no mood selected');
        return;
    }
    
const mood = selectedButton.dataset.mood;
const note = noteInput.value;
const time = new Date().toLocaleDateString();
    
const entry = document.createElement('div');
entry.classList.add('entry');
entry.addEventListener('click', function(event) {
    if (event.target.classList.contains('delete-btn')) {
        entry.remove();
    }
});
entry.innerHTML = `
    <p>${mood} — ${time}</p>
    <p>${note}</p>
    <button class="delete-btn">X</button>
`;

const journalLog = document.getElementById('journalLog');
journalLog.prepend(entry);

noteInput.value = '';
moodButtons.forEach(function(btn) {
    btn.classList.remove('selected');
    moodOptionsDiv.classList.remove('has-selection');
});
});
});