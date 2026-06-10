// 🚀 Safely redirect the current tab to a target website
function visitWebsite(url) {
    if (url) {
        window.location.href = url;
    }
}

// 🕹️ Interactive Hobby Cards Pop-up Alert
// This wrapper ensures the HTML is 100% loaded before running
document.addEventListener("DOMContentLoaded", () => {
    const hobbyCards = document.querySelectorAll('.hobby-card');

    if (hobbyCards.length > 0) {
        hobbyCards.forEach(card => {
            card.addEventListener('click', () => {
                const heading = card.querySelector('h3');
                if (heading) {
                    alert(`Awesome choice! You clicked on my ${heading.innerText} hobby. 🚀`);
                }
            });
        });
    }
});