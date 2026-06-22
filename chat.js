function toggleChat() {
    document.getElementById('chatPopup').classList.toggle('open');
}

document.addEventListener('click', function(e) {
    const popup = document.getElementById('chatPopup');
    const btn   = document.getElementById('chatBtn');
    if (!popup || !btn) return;
    if (popup.classList.contains('open') && !popup.contains(e.target) && !btn.contains(e.target)) {
        popup.classList.remove('open');
    }
});
