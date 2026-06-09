/**
 * EduPicker Application Engine
 */

const students = [
    "Liam Johnson", "Noah Williams", "Oliver Smith", "Elijah Jones", 
    "James Garcia", "William Miller", "Benjamin Davis", "Lucas Rodriguez",
    "Henry Martinez", "Alexander Hernandez", "Mia Lopez", "Ava Gonzalez",
    "Isabella Wilson", "Sophia Anderson", "Charlotte Thomas", "Amelia Taylor",
    "Harper Moore", "Evelyn Jackson", "Abigail Martin", "Emily Lee",
    "Elizabeth Perez", "Sofia Thompson", "Avery White", "Ella Harris"
];

const spinButton = document.getElementById('spin-button');
const wheel = document.getElementById('visual-wheel');
const winnerAnnounce = document.getElementById('winner-announcement');
const winnerName = document.getElementById('winner-name');
const recentList = document.getElementById('recent-picks-list');

let isSpinning = false;

/**
 * Triggers random selection vector operations and CSS transformation frames
 */
function pickStudent() {
    if (isSpinning) return;
    
    isSpinning = true;
    spinButton.disabled = true;
    wheel.classList.remove('spinning');
    void wheel.offsetWidth; // Force element layout reflow
    wheel.classList.add('spinning');
    
    winnerAnnounce.classList.add('opacity-0', 'scale-95');
    winnerAnnounce.classList.remove('opacity-100', 'scale-100');

    setTimeout(() => {
        const randomStudent = students[Math.floor(Math.random() * students.length)];
        winnerName.innerText = randomStudent;
        winnerAnnounce.classList.remove('opacity-0', 'scale-95');
        winnerAnnounce.classList.add('opacity-100', 'scale-100');
        
        addToRecent(randomStudent);
        
        isSpinning = false;
        spinButton.disabled = false;
    }, 3000);
}

/**
 * Inserts selected profile dataset metrics into the DOM sidebar layout tree
 */
function addToRecent(name) {
    const initials = name.split(' ').map(n => n[0]).join('');
    const li = document.createElement('li');
    li.className = "flex items-center justify-between p-sm rounded-lg bg-surface animate-pulse border border-primary-fixed";
    li.innerHTML = `
        <div class="flex items-center gap-md">
            <div class="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-bold text-xs">${initials}</div>
            <span class="font-label-md text-label-md">${name}</span>
        </div>
        <span class="text-xs text-outline">Just now</span>
    `;
    
    recentList.prepend(li);
    if (recentList.children.length > 5) {
        recentList.lastElementChild.remove();
    }
    
    setTimeout(() => li.classList.remove('animate-pulse', 'border-primary-fixed'), 2000);
}

// Global Interaction Triggers
spinButton.addEventListener('click', pickStudent);

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        pickStudent();
    }
});

/**
 * Self-contained Modal Window Component Logic Interface
 */
(function initModalInterface() {
    const modal = document.getElementById('roster-modal');
    const openBtn = document.getElementById('open-roster-btn');
    const closeBtn = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel-modal');
    const overlay = document.getElementById('modal-overlay');

    const toggleModal = () => modal.classList.toggle('hidden');

    if (openBtn) openBtn.addEventListener('click', toggleModal);
    if (closeBtn) closeBtn.addEventListener('click', toggleModal);
    if (cancelBtn) cancelBtn.addEventListener('click', toggleModal);
    if (overlay) overlay.addEventListener('click', toggleModal);
})();