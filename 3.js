document.addEventListener('DOMContentLoaded', function() {

    const themeToggle = document.getElementById('themeToggle');
    
    themeToggle.addEventListener('click', function() {
        const body = document.body;
        
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            this.textContent = '🌙';
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            this.textContent = '☀️';
        }
    });
    
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    const gallery = document.querySelector('.gallery');
    let cards = document.querySelectorAll('.card');
    
    const paintingsData = [
        { title: "CASCATE DI TIVOLI", year: 1781, author: "JEAN-HONORE FRAGONARD" },
        { title: "PORTRAIT OF VINCENT VAN GOGH", year: 1886, author: "VINCENT VAN GOGH" },
        { title: "UNEQUAL MARRIAGE", year: 1862, author: "VASILI PUKIREV" },
        { title: "THE HAPPY VIOLINIST", year: 1624, author: "GERARD VAN HONTHORST" },
        { title: "THE ARCADIAN", year: 1834, author: "THOMAS COLE" },
        { title: "GOLFO DI NAPOLI", year: 1845, author: "IVAN AIVAZOVSKY" }
    ];
    
    let currentSort = null;
    
    function sortAndUpdate() {
        let cardsArray = Array.from(cards);
        
        if (currentSort === 'name-asc') {
            cardsArray.sort((a, b) => {
                const titleA = a.querySelector('.card-info p:first-child').textContent;
                const titleB = b.querySelector('.card-info p:first-child').textContent;
                return titleA.localeCompare(titleB);
            });
        } else if (currentSort === 'name-desc') {
            cardsArray.sort((a, b) => {
                const titleA = a.querySelector('.card-info p:first-child').textContent;
                const titleB = b.querySelector('.card-info p:first-child').textContent;
                return titleB.localeCompare(titleA);
            });
        } else if (currentSort === 'year-asc') {
            cardsArray.sort((a, b) => {
                const indexA = cardsArray.indexOf(a);
                const indexB = cardsArray.indexOf(b);
                return paintingsData[indexA].year - paintingsData[indexB].year;
            });
        } else if (currentSort === 'year-desc') {
            cardsArray.sort((a, b) => {
                const indexA = cardsArray.indexOf(a);
                const indexB = cardsArray.indexOf(b);
                return paintingsData[indexB].year - paintingsData[indexA].year;
            });
        }
        
        cardsArray.forEach(card => gallery.appendChild(card));
    }
    
    const sortBtns = document.querySelectorAll('.sort-btn');
    const sortReset = document.querySelector('.sort-reset');
    
    sortBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            sortBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentSort = this.dataset.sort;
            sortAndUpdate();
        });
    });
    
    sortReset.addEventListener('click', function() {
        sortBtns.forEach(b => b.classList.remove('active'));
        currentSort = null;
        const originalOrder = Array.from(cards).sort((a, b) => {
            const indexA = parseInt(a.getAttribute('data-original-index') || 0);
            const indexB = parseInt(b.getAttribute('data-original-index') || 0);
            return indexA - indexB;
        });
        originalOrder.forEach(card => gallery.appendChild(card));
    });
    
    cards.forEach((card, idx) => {
        card.setAttribute('data-original-index', idx);
    });
    
    function searchCards() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        cards.forEach(card => {
            const title = card.querySelector('.card-info p:first-child').textContent.toLowerCase();
            if (searchTerm === '' || title.includes(searchTerm)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    }
    
    searchButton.addEventListener('click', searchCards);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchCards();
        }
    });
    
    const style = document.createElement('style');
    style.textContent = `
        .card-info p {
            transition: opacity 0.2s ease, transform 0.2s ease;
            margin: 5px 0;
        }
    `;
    document.head.appendChild(style);
    
    cards.forEach((card, index) => {
        const titleP = card.querySelector('.card-info p:first-child');
        const yearP = card.querySelector('.card-info p:last-child');
        
        const originalTitle = titleP.textContent;
        const originalYear = yearP.textContent;
        const authorName = paintingsData[index].author;
        const paintingYear = paintingsData[index].year;
        
        card.addEventListener('mouseenter', function() {
            titleP.style.opacity = '0';
            yearP.style.opacity = '0';
            titleP.style.transform = 'translateY(-5px)';
            yearP.style.transform = 'translateY(-5px)';
            
            setTimeout(() => {
                titleP.textContent = authorName;
                yearP.textContent = paintingYear;
                titleP.style.opacity = '1';
                yearP.style.opacity = '1';
                titleP.style.transform = 'translateY(0)';
                yearP.style.transform = 'translateY(0)';
            }, 200);
        });
        
        card.addEventListener('mouseleave', function() {
            titleP.style.opacity = '0';
            yearP.style.opacity = '0';
            titleP.style.transform = 'translateY(-5px)';
            yearP.style.transform = 'translateY(-5px)';
            
            setTimeout(() => {
                titleP.textContent = originalTitle;
                yearP.textContent = originalYear;
                titleP.style.opacity = '1';
                yearP.style.opacity = '1';
                titleP.style.transform = 'translateY(0)';
                yearP.style.transform = 'translateY(0)';
            }, 200);
        });
    });
});