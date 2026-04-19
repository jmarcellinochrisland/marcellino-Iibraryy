const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Comics elements
const comicsSearchInput = document.querySelector("#comicsSearch");
const comicsFilterButtons = document.querySelectorAll("#comics .button-container .view-all-btn");
const comicsProjectCards = document.querySelectorAll("#comicsGrid .project-card");
const comicsGenreFilter = document.querySelector("#comics .genre-selector select");

// Tokusatsu elements
const tokusatsuSearchInput = document.querySelector("#tokusatsuSearch");
const tokusatsuFilterButtons = document.querySelectorAll("#tokusatsu .button-container .view-all-btn");
const tokusatsuProjectCards = document.querySelectorAll("#tokusatsuGrid .project-card");
const tokusatsuGenreFilter = document.querySelector("#tokusatsu .genre-selector select");

// Hamburger menu functionality
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-menu a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

// Search functionality for Comics
function filterComics(searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    
    comicsProjectCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const genre = card.querySelector(".genre-tag").textContent.toLowerCase();
        
        const matches = title.includes(term) || 
                       description.includes(term) || 
                       genre.includes(term);
        
        if (matches || term === "") {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else {
            card.style.display = "none";
        }
    });
    
    showNoResultsMessage(comicsProjectCards, "#comicsGrid", term, "comics");
}

// Search functionality for Tokusatsu
function filterTokusatsu(searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    
    tokusatsuProjectCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const genre = card.querySelector(".genre-tag").textContent.toLowerCase();
        
        const matches = title.includes(term) || 
                       description.includes(term) || 
                       genre.includes(term);
        
        if (matches || term === "") {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else {
            card.style.display = "none";
        }
    });
    
    showNoResultsMessage(tokusatsuProjectCards, "#tokusatsuGrid", term, "tokusatsu");
}

// Generic no results message function
function showNoResultsMessage(cards, gridSelector, term, section) {
    const visibleCards = Array.from(cards).filter(card => 
        card.style.display !== "none"
    );
    
    const existingMessage = document.querySelector(`${gridSelector} .no-results`);
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (visibleCards.length === 0 && term !== "") {
        const projectGrid = document.querySelector(gridSelector);
        const noResultsMessage = document.createElement("div");
        noResultsMessage.className = "no-results";
        noResultsMessage.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: #667eea;"></i>
                <h3 style="margin-bottom: 0.5rem;">No ${section} found</h3>
                <p>Try searching for different keywords</p>
            </div>
        `;
        projectGrid.appendChild(noResultsMessage);
    }
}

// Event listeners for search
if (comicsSearchInput) {
    comicsSearchInput.addEventListener("input", (e) => {
        filterComics(e.target.value);
    });
    
    comicsSearchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            filterComics(e.target.value);
        }
    });
    
    const comicsSearchBtn = comicsSearchInput.nextElementSibling;
    if (comicsSearchBtn) {
        comicsSearchBtn.addEventListener("click", () => {
            filterComics(comicsSearchInput.value);
            comicsSearchInput.focus();
        });
    }
}

if (tokusatsuSearchInput) {
    tokusatsuSearchInput.addEventListener("input", (e) => {
        filterTokusatsu(e.target.value);
    });
    
    tokusatsuSearchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            filterTokusatsu(e.target.value);
        }
    });
    
    const tokusatsuSearchBtn = tokusatsuSearchInput.nextElementSibling;
    if (tokusatsuSearchBtn) {
        tokusatsuSearchBtn.addEventListener("click", () => {
            filterTokusatsu(tokusatsuSearchInput.value);
            tokusatsuSearchInput.focus();
        });
    }
}

// Category filtering functionality for Comics
function filterComicsByCategory(category, button) {
    // Remove active class from all comics buttons
    comicsFilterButtons.forEach(btn => btn.classList.remove("active"));
    
    // Add active class to clicked button
    if (button) button.classList.add("active");
    
    comicsProjectCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category") || "popular";
        
        if (category === "all") {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else if (category === "new" && cardCategory === "new") {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else if (category === "popular" && cardCategory !== "new") {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else {
            card.style.display = "none";
        }
    });
    
    showCategoryNoResults(comicsProjectCards, "#comicsGrid", category, "comics");
}

// Category filtering functionality for Tokusatsu
function filterTokusatsuByCategory(category, button) {
    // Remove active class from all tokusatsu buttons
    tokusatsuFilterButtons.forEach(btn => btn.classList.remove("active"));
    
    // Add active class to clicked button
    if (button) button.classList.add("active");
    
    tokusatsuProjectCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category") || "popular";
        
        if (category === "all") {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else if (category === "new" && cardCategory === "new") {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else if (category === "popular" && cardCategory !== "new") {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else {
            card.style.display = "none";
        }
    });
    
    showCategoryNoResults(tokusatsuProjectCards, "#tokusatsuGrid", category, "tokusatsu");
}

// Generic category no results function
function showCategoryNoResults(cards, gridSelector, category, section) {
    const visibleCards = Array.from(cards).filter(card => 
        card.style.display !== "none"
    );
    
    const existingMessage = document.querySelector(`${gridSelector} .no-results`);
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (visibleCards.length === 0) {
        const projectGrid = document.querySelector(gridSelector);
        const noResultsMessage = document.createElement("div");
        noResultsMessage.className = "no-results";
        noResultsMessage.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; color: #667eea;"></i>
                <h3 style="margin-bottom: 0.5rem;">No ${category} ${section} found</h3>
                <p>Try selecting a different category or check back later for new content.</p>
            </div>
        `;
        projectGrid.appendChild(noResultsMessage);
    }
}

// Add event listeners to comics filter buttons
comicsFilterButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        const buttonText = e.target.textContent.toLowerCase();
        
        if (buttonText === "new") {
            filterComicsByCategory("new", e.target);
        } else if (buttonText === "popular") {
            filterComicsByCategory("popular", e.target);
        } else if (buttonText === "view all") {
            filterComicsByCategory("all", e.target);
        }
    });
});

// Add event listeners to tokusatsu filter buttons
tokusatsuFilterButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        const buttonText = e.target.textContent.toLowerCase();
        
        if (buttonText === "new") {
            filterTokusatsuByCategory("new", e.target);
        } else if (buttonText === "popular") {
            filterTokusatsuByCategory("popular", e.target);
        } else if (buttonText === "view all") {
            filterTokusatsuByCategory("all", e.target);
        }
    });
});

// Genre filtering functionality for Comics
if (comicsGenreFilter) {
    comicsGenreFilter.addEventListener("change", (e) => {
        const selectedGenre = e.target.value;
        filterComicsByGenre(selectedGenre);
    });
}

// Genre filtering functionality for Tokusatsu
if (tokusatsuGenreFilter) {
    tokusatsuGenreFilter.addEventListener("change", (e) => {
        const selectedGenre = e.target.value;
        filterTokusatsuByGenre(selectedGenre);
    });
}

function filterComicsByGenre(genre) {
    comicsProjectCards.forEach(card => {
        const cardGenres = card.getAttribute("data-genres") || "";
        const genresArray = cardGenres.split(",").map(g => g.trim());
        
        if (genre === "all" || genresArray.includes(genre)) {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else {
            card.style.display = "none";
        }
    });
    
    showGenreNoResults(comicsProjectCards, "#comicsGrid", genre, "comics");
}

function filterTokusatsuByGenre(genre) {
    tokusatsuProjectCards.forEach(card => {
        const cardGenres = card.getAttribute("data-genres") || "";
        const genresArray = cardGenres.split(",").map(g => g.trim());
        
        if (genre === "all" || genresArray.includes(genre)) {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.3s ease";
        } else {
            card.style.display = "none";
        }
    });
    
    showGenreNoResults(tokusatsuProjectCards, "#tokusatsuGrid", genre, "tokusatsu");
}

// Generic genre no results function
function showGenreNoResults(cards, gridSelector, genre, section) {
    const visibleCards = Array.from(cards).filter(card => 
        card.style.display !== "none"
    );
    
    const existingMessage = document.querySelector(`${gridSelector} .no-results`);
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (visibleCards.length === 0 && genre !== "all") {
        const projectGrid = document.querySelector(gridSelector);
        const noResultsMessage = document.createElement("div");
        noResultsMessage.className = "no-results";
        noResultsMessage.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-filter" style="font-size: 3rem; margin-bottom: 1rem; color: #667eea;"></i>
                <h3 style="margin-bottom: 0.5rem;">No ${genre} ${section} found</h3>
                <p>Try selecting a different genre or check back later for new content.</p>
            </div>
        `;
        projectGrid.appendChild(noResultsMessage);
    }
}

// Add fade in animation
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// AI Recommendation System
class AIRecommendationEngine {
    constructor() {
        this.userPreferences = this.loadUserPreferences();
        this.viewHistory = this.loadViewHistory();
        this.mangaDatabase = this.createMangaDatabase();
        this.init();
    }

    init() {
        this.initRecommendations();
        this.setupEventListeners();
    }

    createMangaDatabase() {
        return {
            // Additional manga for recommendations
            "Attack on Titan": {
                title: "Attack on Titan",
                genres: ["action", "dark", "post-apocalyptic"],
                description: "Humanity fights for survival against giant humanoid Titans.",
                popularity: 95,
                rating: 4.8,
                year: 2013,
                similar: ["Demon Slayer", "Tokyo Ghoul", "Jujutsu Kaisen"]
            },
            "Demon Slayer": {
                title: "Demon Slayer",
                genres: ["action", "supernatural", "historical"],
                description: "A young boy becomes a demon slayer to save his sister.",
                popularity: 98,
                rating: 4.9,
                year: 2019,
                similar: ["Attack on Titan", "Jujutsu Kaisen", "Chainsaw Man"]
            },
            "Jujutsu Kaisen": {
                title: "Jujutsu Kaisen",
                genres: ["action", "supernatural", "school"],
                description: "Students battle cursed spirits in modern Japan.",
                popularity: 92,
                rating: 4.7,
                year: 2020,
                similar: ["Demon Slayer", "My Hero Academia", "Chainsaw Man"]
            },
            "Tokyo Ghoul": {
                title: "Tokyo Ghoul",
                genres: ["action", "dark", "supernatural"],
                description: "A college student becomes half-ghoul after a deadly encounter.",
                popularity: 88,
                rating: 4.6,
                year: 2014,
                similar: ["Attack on Titan", "Demon Slayer", "Death Note"]
            },
            "Death Note": {
                title: "Death Note",
                genres: ["psychological", "thriller", "supernatural"],
                description: "A genius student discovers a notebook that kills anyone whose name is written in it.",
                popularity: 94,
                rating: 4.9,
                year: 2006,
                similar: ["Tokyo Ghoul", "Attack on Titan", "Code Geass"]
            },
            "Spy x Family": {
                title: "Spy x Family",
                genres: ["comedy", "action", "family"],
                description: "A spy must build a fake family to execute a mission.",
                popularity: 91,
                rating: 4.8,
                year: 2019,
                similar: ["My Hero Academia", "One Piece", "Naruto"]
            },
            "Berserk": {
                title: "Berserk",
                genres: ["dark", "fantasy", "action"],
                description: "A lone warrior seeks revenge in a medieval world.",
                popularity: 85,
                rating: 4.9,
                year: 1989,
                similar: ["Attack on Titan", "Tokyo Ghoul", "Vinland Saga"]
            },
            "Vinland Saga": {
                title: "Vinland Saga",
                genres: ["historical", "action", "drama"],
                description: "A young Viking warrior seeks revenge and purpose.",
                popularity: 87,
                rating: 4.7,
                year: 2019,
                similar: ["Berserk", "Attack on Titan", "One Piece"]
            }
        };
    }

    loadUserPreferences() {
        const stored = localStorage.getItem('userPreferences');
        return stored ? JSON.parse(stored) : {
            favoriteGenres: [],
            recentlyViewed: [],
            ratings: {},
            preferredTone: 'balanced'
        };
    }

    loadViewHistory() {
        const stored = localStorage.getItem('viewHistory');
        return stored ? JSON.parse(stored) : [];
    }

    saveUserPreferences() {
        localStorage.setItem('userPreferences', JSON.stringify(this.userPreferences));
    }

    saveViewHistory() {
        localStorage.setItem('viewHistory', JSON.stringify(this.viewHistory));
    }

    trackView(mangaTitle) {
        if (!this.viewHistory.includes(mangaTitle)) {
            this.viewHistory.unshift(mangaTitle);
            if (this.viewHistory.length > 10) {
                this.viewHistory.pop();
            }
            this.saveViewHistory();
        }
    }

    calculateRecommendationScore(manga, preferenceType) {
        let score = 0;
        
        switch(preferenceType) {
            case 'trending':
                score = manga.popularity * 0.7 + manga.rating * 5 * 0.3;
                break;
            case 'similar':
                score = this.calculateSimilarityScore(manga);
                break;
            case 'new':
                score = manga.year >= 2019 ? 100 : 50;
                break;
            default: // balanced
                score = (manga.popularity * 0.4 + manga.rating * 5 * 0.3 + this.calculateSimilarityScore(manga) * 0.3);
        }
        
        // Boost score if matches user's favorite genres
        if (this.userPreferences.favoriteGenres.length > 0) {
            const genreMatch = manga.genres.some(genre => 
                this.userPreferences.favoriteGenres.includes(genre)
            );
            if (genreMatch) score += 20;
        }
        
        return score;
    }

    calculateSimilarityScore(manga) {
        let score = 50; // Base score
        
        // Check similarity with viewed manga
        for (const viewedManga of this.viewHistory) {
            if (this.mangaDatabase[viewedManga] && 
                this.mangaDatabase[viewedManga].similar.includes(manga.title)) {
                score += 30;
            }
        }
        
        // Check genre preferences
        if (this.userPreferences.favoriteGenres.length > 0) {
            const matchingGenres = manga.genres.filter(genre => 
                this.userPreferences.favoriteGenres.includes(genre)
            ).length;
            score += matchingGenres * 10;
        }
        
        return Math.min(score, 100);
    }

    generateRecommendations(preferenceType = 'balanced', count = 4) {
        const recommendations = [];
        const mangaList = Object.values(this.mangaDatabase);
        
        // Filter out already viewed manga
        const unviewedManga = mangaList.filter(manga => 
            !this.viewHistory.includes(manga.title)
        );
        
        // Calculate scores and sort
        const scoredManga = unviewedManga.map(manga => ({
            ...manga,
            score: this.calculateRecommendationScore(manga, preferenceType)
        })).sort((a, b) => b.score - a.score);
        
        // Get top recommendations
        return scoredManga.slice(0, count);
    }

    displayRecommendations(recommendations) {
        const grid = document.getElementById('aiRecommendationsGrid');
        grid.innerHTML = '';
        
        recommendations.forEach((manga, index) => {
            const card = document.createElement('div');
            card.className = 'ai-recommendation-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            const reasonText = this.getRecommendationReason(manga);
            
            card.innerHTML = `
                <div class="ai-card-badge">
                    <i class="fas fa-robot"></i> AI Pick
                </div>
                <div class="ai-card-image">
                    <img src="https://picsum.photos/seed/${manga.title.replace(/\s+/g, '')}/200/280.jpg" 
                         alt="${manga.title}" loading="lazy">
                    <div class="ai-card-overlay">
                        <button class="ai-view-btn" data-manga="${manga.title}">
                            <i class="fas fa-book-open"></i> View Details
                        </button>
                    </div>
                </div>
                <div class="ai-card-content">
                    <h3>${manga.title}</h3>
                    <div class="ai-genre-tags">
                        ${manga.genres.map(genre => `<span class="ai-genre-tag">${genre}</span>`).join('')}
                    </div>
                    <p class="ai-description">${manga.description}</p>
                    <div class="ai-card-stats">
                        <div class="ai-rating">
                            <i class="fas fa-star"></i> ${manga.rating}
                        </div>
                        <div class="ai-popularity">
                            <i class="fas fa-fire"></i> ${manga.popularity}%
                        </div>
                    </div>
                    <div class="ai-recommendation-reason">
                        <i class="fas fa-lightbulb"></i>
                        <span>${reasonText}</span>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        });
        
        // Add event listeners to view buttons
        document.querySelectorAll('.ai-view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mangaTitle = e.currentTarget.getAttribute('data-manga');
                this.trackView(mangaTitle);
                this.showMangaDetails(mangaTitle);
            });
        });
    }

    getRecommendationReason(manga) {
        const reasons = [];
        
        if (manga.popularity >= 95) {
            reasons.push("Trending worldwide");
        }
        
        if (manga.rating >= 4.8) {
            reasons.push("Highly rated");
        }
        
        if (this.viewHistory.length > 0) {
            const similarManga = this.viewHistory.find(viewed => 
                this.mangaDatabase[viewed] && 
                this.mangaDatabase[viewed].similar.includes(manga.title)
            );
            if (similarManga) {
                reasons.push(`Similar to ${similarManga}`);
            }
        }
        
        if (manga.year >= 2020) {
            reasons.push("Recent release");
        }
        
        return reasons.length > 0 ? reasons[0] : "Recommended for you";
    }

    handleReadWatch(title, isTokusatsu) {
        const action = isTokusatsu ? 'watch' : 'read';
        
        // Get content sources for this title
        const sources = contentSources[title];
        
        if (sources && sources.sources.length > 0) {
            // Directly open the first source
            window.open(sources.sources[0].url, '_blank');
        } else {
            // Fallback to search if no specific sources
            const searchQuery = encodeURIComponent(title);
            const searchUrl = isTokusatsu 
                ? `https://www.youtube.com/results?search_query=${searchQuery}+episode`
                : `https://www.google.com/search?q=${searchQuery}+manga+read+online`;
            window.open(searchUrl, '_blank');
        }
    }

    showMangaDetails(mangaTitle) {
        const manga = this.mangaDatabase[mangaTitle];
        if (!manga) return;
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'ai-manga-modal';
        modal.innerHTML = `
            <div class="ai-modal-content">
                <div class="ai-modal-header">
                    <h2>${manga.title}</h2>
                    <button class="ai-modal-close">&times;</button>
                </div>
                <div class="ai-modal-body">
                    <div class="ai-modal-image">
                        <img src="https://picsum.photos/seed/${manga.title.replace(/\s+/g, '')}/300/400.jpg" 
                             alt="${manga.title}">
                    </div>
                    <div class="ai-modal-info">
                        <div class="ai-modal-genres">
                            ${manga.genres.map(genre => `<span class="ai-genre-tag">${genre}</span>`).join('')}
                        </div>
                        <p class="ai-modal-description">${manga.description}</p>
                        <div class="ai-modal-stats">
                            <div class="stat-item">
                                <i class="fas fa-star"></i>
                                <span>Rating: ${manga.rating}/5.0</span>
                            </div>
                            <div class="stat-item">
                                <i class="fas fa-fire"></i>
                                <span>Popularity: ${manga.popularity}%</span>
                            </div>
                            <div class="stat-item">
                                <i class="fas fa-calendar"></i>
                                <span>Year: ${manga.year}</span>
                            </div>
                        </div>
                        <div class="ai-modal-actions">
                            <button class="ai-action-btn primary">
                                <i class="fas fa-book-reader"></i> Start Reading
                            </button>
                            <button class="ai-action-btn secondary">
                                <i class="fas fa-heart"></i> Add to Favorites
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add modal functionality
        modal.querySelector('.ai-modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Handle favorite button
        modal.querySelector('.ai-action-btn.secondary').addEventListener('click', () => {
            this.addToFavorites(mangaTitle);
            modal.remove();
        });
        
        // Handle read/watch button
        modal.querySelector('.ai-action-btn.primary').addEventListener('click', () => {
            const isTokusatsu = manga.type === 'tokusatsu';
            this.handleReadWatch(mangaTitle, isTokusatsu);
            modal.remove();
        });
    }

    addToFavorites(mangaTitle) {
        if (!this.userPreferences.favoriteGenres.includes(mangaTitle)) {
            const manga = this.mangaDatabase[mangaTitle];
            if (manga) {
                manga.genres.forEach(genre => {
                    if (!this.userPreferences.favoriteGenres.includes(genre)) {
                        this.userPreferences.favoriteGenres.push(genre);
                    }
                });
                this.saveUserPreferences();
                this.showNotification(`${mangaTitle} added to favorites!`);
            }
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'ai-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    setupEventListeners() {
        // Refresh button
        document.getElementById('refreshAiBtn').addEventListener('click', () => {
            const preferenceType = document.getElementById('aiPreferenceFilter').value;
            this.refreshRecommendations(preferenceType);
        });
        
        // Preference filter
        document.getElementById('aiPreferenceFilter').addEventListener('change', (e) => {
            this.refreshRecommendations(e.target.value);
        });
    }

    refreshRecommendations(preferenceType) {
        const grid = document.getElementById('aiRecommendationsGrid');
        grid.style.opacity = '0.5';
        
        setTimeout(() => {
            const recommendations = this.generateRecommendations(preferenceType);
            this.displayRecommendations(recommendations);
            grid.style.opacity = '1';
        }, 300);
    }

    initRecommendations() {
        const recommendations = this.generateRecommendations('balanced');
        this.displayRecommendations(recommendations);
    }
}

// Database of reading/watching sources
const contentSources = {
    // Comics
    "One Piece": {
        type: "comic",
        sources: [
            { name: "MangaPlus", url: "https://mangaplus.shueisha.co.jp/titles/100140", description: "Official Shonen Jump source" },
          
        ]
    },
    "Naruto Shippuden": {
        type: "comic", 
        sources: [
            { name: "Komikindo", url: "https://komiku.org/manga/naruto/", description: "Complete series available" },
           
        ]
    },
    "My Hero Academia": {
        type: "comic",
        sources: [
            { name: "komikindo", url: "https://komiku.org/manga/boku-no-hero-academia-indonesia/", description: "Latest chapters free" },
        ]
    },
    "Chainsaw Man": {
        type: "comic",
        sources: [
            { name: "MangaPlus", url: "https://www.mangaplus.com/title/100138", description: "Part 2 ongoing" },
            { name: "Viz Media", url: "https://www.viz.com/chainsaw-man", description: "English release" }
        ]
    },
    "Detective Conan": {
        type: "comic",
        sources: [
            { name: "shirayub", url: "https://shiyurasub.blogspot.com/2021/10/detektif-conan.html", description: "Case Closed manga" },
        ]
    },
    "Dragon Ball": {
        type: "comic",
        sources: [
            { name: "Mangareh", url: "https://mangareh.blogspot.com/2011/01/dragon-ball-z-chapter-01-pejuang.html", description: "Super ongoing" },
        ]
    },
    
    // Tokusatsu
    "Ultraman Zero": {
        type: "tokusatsu",
        sources: [
        { name: "YouTube", url: "https://youtube.com/playlist?list=PLvRHZWsaJmkIuGUAhZa4BmBsxflRsisIS&si=J3JDifd9-hO5dpjH", description: "Full movies and episodes" },
        ]
    },
    "Mystic Force": {
        type: "tokusatsu",
        sources: [
            { name: "youtube", url: "https://youtube.com/playlist?list=PLbt09tWqepBSmLrNIPjhW4WMOo-Jmkc_q&si=gmXRjgKbm5MGCJu0", description: "Complete series" },
        ]
    },
    "Kamen Rider Ohma Zi-O": {
        type: "tokusatsu",
        sources: [
            { name: "YouTube", url: "https://youtube.com/playlist?list=PLmvEg7JUOfYxMTJHhK_V5ZhhdmMo5zcrX&si=dZ_NPGrn531vc75e", description: "Final episodes" },
        ]
    },
    "Den-O": {
        type: "tokusatsu",
        sources: [
            { name: "YouTube", url: "https://www.youtube.com/results?search_query=kamen+rider+den-o+english+sub", description: "With subtitles" }
        ]
    },
    "Zyuranger": {
        type: "tokusatsu",
        sources: [
            { name: "YouTube", url: "https://youtu.be/F8WYsNv65XA?list=PLme_FX4Gw4mL4cbMRMmiPtfD8BpcVy2PX", description: "Original Japanese series" },
        ]
    },
    "Ultraman Nexus": {
        type: "tokusatsu",
        sources: [
            { name: "YouTube", url: "https://www.youtube.com/results?search_query=ultraman+nexus+english", description: "Full series" },
        ]
    }
};

// Preview Modal Functionality
class PreviewModal {
    constructor() {
        // Check if modal elements exist
        this.modal = document.getElementById('previewModal');
        if (!this.modal) {
            console.error('Preview modal not found!');
            return;
        }
        
        this.modalTitle = document.getElementById('modalTitle');
        this.actionText = document.getElementById('actionText');
        this.readWatchBtn = document.getElementById('readWatchBtn');
        this.closeBtn = this.modal.querySelector('.preview-modal-close');

        console.log('PreviewModal initialized');
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Close modal events
        this.closeBtn.addEventListener('click', () => {
            console.log('Close button clicked');
            this.closeModal();
        });
        
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                console.log('Modal backdrop clicked');
                this.closeModal();
            }
        });

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                console.log('Escape key pressed');
                this.closeModal();
            }
        });

        // Add event listeners to all preview buttons
        this.setupPreviewButtons();
    }

    setupPreviewButtons() {
        // Get all preview buttons in comics and tokusatsu sections
        const previewButtons = document.querySelectorAll('.view-btn');
        console.log('Found preview buttons:', previewButtons.length);
        
        previewButtons.forEach((button, index) => {
            console.log(`Setting up button ${index}`);
            button.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Preview button clicked!');
                const card = button.closest('.project-card');
                if (card) {
                    console.log('Card found:', card);
                    this.showPreview(card);
                } else {
                    console.error('Card not found!');
                }
            });
        });
    }

    showPreview(card) {
        console.log('showPreview called with card:', card);
        
        const title = card.querySelector('h3').textContent;
        const image = card.querySelector('.card-image img').src;
        const genreText = card.querySelector('.genre-tag').textContent;
        const description = card.querySelector('.card-content p').textContent;
        
        console.log('Card data:', { title, image, genreText, description });
        
        // Check if this is a tokusatsu card
        const isTokusatsu = card.closest('#tokusatsuGrid') !== null;
        console.log('Is tokusatsu:', isTokusatsu);
        
        // Reset modal to initial state
        this.modalImage.style.display = 'block';
        this.modal.querySelector('.preview-modal-actions').style.display = 'flex';
        
        // Populate modal
        this.modalTitle.textContent = title;
        this.modalImage.src = image;
        this.modalImage.alt = title;
        this.modalDescription.textContent = description;
        
        // Set action button text based on type
        this.actionText.textContent = isTokusatsu ? 'Watch Now' : 'Read Now';
        
        // Handle genres
        this.modalGenres.innerHTML = '';
        const genres = genreText.split('·').map(g => g.trim()).filter(g => g);
        genres.forEach(genre => {
            const span = document.createElement('span');
            span.textContent = genre;
            this.modalGenres.appendChild(span);
        });
        
        // Set read/watch button functionality
        this.readWatchBtn.onclick = () => {
            this.handleReadWatch(title, isTokusatsu);
        };
        
        // Show modal
        console.log('Opening modal...');
        this.openModal();
    }

    openModal() {
        console.log('openModal called, showing modal');
        this.modal.style.opacity = '1';
        this.modal.style.visibility = 'visible';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    closeModal() {
        console.log('closeModal called, removing active class');
        this.modal.style.opacity = '0';
        this.modal.style.visibility = 'hidden';
        document.body.style.overflow = ''; // Restore scrolling
    }

    handleReadWatch(title, isTokusatsu) {
        const action = isTokusatsu ? 'watch' : 'read';
        
        // Get content sources for this title
        const sources = contentSources[title];
        
        if (sources && sources.sources.length > 0) {
            // Directly open the first source
            window.open(sources.sources[0].url, '_blank');
        } else {
            // Fallback to search if no specific sources
            this.showFallbackSearch(title, isTokusatsu);
        }
    }

    showSourcesModal(title, sources, isTokusatsu) {
        const action = isTokusatsu ? 'Watch' : 'Read';
        
        // Create sources modal content
        const sourcesHtml = sources.sources.map(source => `
            <div class="source-item">
                <h4>${source.name}</h4>
                <p>${source.description}</p>
                <a href="${source.url}" target="_blank" class="source-link">
                    <i class="fas fa-external-link-alt"></i> ${action} on ${source.name}
                </a>
            </div>
        `).join('');
        
        // Update modal content to show sources
        this.modalTitle.textContent = `${action} ${title}`;
        this.modalImage.style.display = 'none';
        this.modalGenres.innerHTML = '';
        this.modalDescription.innerHTML = `
            <div class="sources-container">
                <h3>Choose where to ${action.toLowerCase()}:</h3>
                ${sourcesHtml}
            </div>
        `;
        
        // Hide action buttons since we're showing sources
        this.modal.querySelector('.preview-modal-actions').style.display = 'none';
        
        // Show modal
        this.openModal();
    }

    showFallbackSearch(title, isTokusatsu) {
        const action = isTokusatsu ? 'watch' : 'read';
        const searchQuery = encodeURIComponent(`${title} ${isTokusatsu ? 'tokusatsu' : 'manga'} ${action}`);
        
        this.modalTitle.textContent = `${action} ${title}`;
        this.modalImage.style.display = 'none';
        this.modalGenres.innerHTML = '';
        this.modalDescription.innerHTML = `
            <div class="sources-container">
                <h3>No direct sources found. Try searching:</h3>
                <div class="source-item">
                    <h4>Google Search</h4>
                    <p>Search for ${title} to ${action}</p>
                    <a href="https://www.google.com/search?q=${searchQuery}" target="_blank" class="source-link">
                        <i class="fas fa-search"></i> Search on Google
                    </a>
                </div>
                <div class="source-item">
                    <h4>YouTube</h4>
                    <p>Find ${action} content on YouTube</p>
                    <a href="https://www.youtube.com/results?search_query=${searchQuery}" target="_blank" class="source-link">
                        <i class="fab fa-youtube"></i> Search on YouTube
                    </a>
                </div>
            </div>
        `;
        
        // Hide action buttons
        this.modal.querySelector('.preview-modal-actions').style.display = 'none';
        
        this.openModal();
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'preview-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 2rem;
            right: 2rem;
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 8px 25px rgba(40, 167, 69, 0.3);
            z-index: 10001;
            animation: slideInRight 0.3s ease;
            transition: opacity 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize AI Recommendation Engine
document.addEventListener('DOMContentLoaded', () => {
    new AIRecommendationEngine();
    new PreviewModal();
});
