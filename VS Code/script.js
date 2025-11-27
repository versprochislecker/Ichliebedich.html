// Diese Funktion wird aufgerufen, wenn auf das Herz geklickt wird
function revealMessage() {
    // 1. Hole die Elemente vom HTML
    const startScreen = document.getElementById('start-screen');
    const messageScreen = document.getElementById('message-screen');
    const heart = document.getElementById('heart');

    // 2. Entferne die Hover-Effekte (damit es auf dem Handy sauber aussieht)
    heart.style.pointerEvents = 'none';

    // 3. Verstecke den Start-Bildschirm
    startScreen.classList.add('hidden');

    // 4. Zeige den Überraschungs-Bildschirm
    messageScreen.classList.remove('hidden');
}