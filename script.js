// Get the search box and buttons
const searchBox = document.querySelector('.search-box');
const searchForm = document.querySelector('form');
const luckyButton = document.querySelectorAll('.btn')[1];

// Focus search box on page load
window.addEventListener('load', () => {
    searchBox.focus();
});

// Handle form submission
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchBox.value;
    if (query) {
        // Redirect to Google search
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }
});

// Handle "I'm Feeling Lucky" button
luckyButton.addEventListener('click', () => {
    const query = searchBox.value;
    if (query) {
        // Redirect to Google's "I'm Feeling Lucky" search
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=1`;
    }
});

// Allow Enter key to submit search
searchBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchForm.dispatchEvent(new Event('submit'));
    }
});