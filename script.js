let quotes = [];

const quoteInput = document.getElementById('quoteInput');
const authorInput = document.getElementById('authorInput');
const yearInput = document.getElementById('yearInput');
const addBtn = document.getElementById('addBtn');
const quotesList = document.getElementById('quotesList');

// Fonction pour afficher les citations
function displayQuotes() {
    // Trier les citations : (Likes - Dislikes) décroissant
    quotes.sort((a, b) => (b.likes - b.dislikes) - (a.likes - a.dislikes));

    quotesList.innerHTML = '';

    quotes.forEach((q, index) => {
        const card = document.createElement('div');
        card.className = 'quote-card';
        card.innerHTML = `
            <div class="quote-content">
                <h3>"${q.text}"</h3>
                <p>${q.author} - ${q.year}</p>
            </div>
            <div class="actions">
                <div class="action-item" onclick="vote(${index}, 'like')">
                    <i class="fa-regular fa-thumbs-up"></i>
                    <span>${q.likes}</span>
                </div>
                <div class="action-item" onclick="vote(${index}, 'dislike')">
                    <i class="fa-regular fa-thumbs-down"></i>
                    <span>${q.dislikes}</span>
                </div>
            </div>
        `;
        quotesList.appendChild(card);
    });
}

// Ajouter une citation
addBtn.addEventListener('click', () => {
    if (quoteInput.value.trim() === "") return;

    const newQuote = {
        text: quoteInput.value,
        author: authorInput.value || "Anonyme",
        year: yearInput.value || "N/A",
        likes: 0,
        dislikes: 0
    };

    quotes.push(newQuote);
    quoteInput.value = '';
    authorInput.value = '';
    yearInput.value = '';
    displayQuotes();
});

// Voter
function vote(index, type) {
    if (type === 'like') {
        quotes[index].likes++;
    } else {
        quotes[index].dislikes++;
    }
    displayQuotes(); // Rafraîchir pour mettre à jour l'ordre
}