const searchForm = document.querySelector("#search-form");
const resultsContainer = document.querySelector('#wordresults');
const clearBtn = document.querySelector('#clear-btn');
const API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

function loadRecentSearches() {
    return JSON.parse(localStorage.getItem('recentSearches')) || [];
}

function saveRecentSearches(newWord) {
    let searches = loadRecentSearches();
    if (newWord && !searches.includes(newWord)) {
        searches.unshift(newWord);
        searches = searches.slice(0, 5); 
        localStorage.setItem('recentSearches', JSON.stringify(searches));
    }
    displayRecentSearches();
}

function displayRecentSearches() {
    const searches = loadRecentSearches();
    const historyList = document.querySelector('#recent-searches-list');
    if (historyList) {
        historyList.innerHTML = searches.map(word => 
            `<button class="history-btn" data-word="${word}">${word}</button>`
        ).join(" ");
        
        historyList.querySelectorAll('.history-btn').forEach(btn => {
            btn.addEventListener('click', () => getWordData(btn.dataset.word));
        });
    }
}

async function getWordData(userInput) {
    const cleaned = cleanupInput(userInput);
    if (!cleaned) {
        resultsContainer.textContent = "The world is vast, but that word isn't on our map yet.";
        return;
    }

    resultsContainer.innerHTML = `<div class="loading">The Sage is scouring the deepest scrolls for '${cleaned}'...</div>`;

    try {
        const response = await fetch(`${API_URL}${cleaned}`);
        
        if (!response.ok) {
            resultsContainer.innerHTML = `
                <div class="error-card">
                    <span class="owl-icon">🦉</span>
                    <p>The world is vast, but "${cleaned}" isn't on our map yet.</p>
                </div>`;
            return;
        }

        const data = await response.json();
        const wordData = data[0]; 

        const meaningHTML = wordData.meanings.map(meaning => {
            const definitionHTML = meaning.definitions
                .map(def => `<li>${def.definition}</li>`) 
                .join(""); 

            const synonyms = meaning.synonyms && meaning.synonyms.length > 0 
                ? `<p class="syns"><strong>Synonyms:</strong> ${meaning.synonyms.slice(0, 5).join(", ")}</p>` 
                : "";
            
            return `
                <div class="meaning-section">
                    <h3>${meaning.partOfSpeech}</h3>
                    <ul>${definitionHTML}</ul>
                    ${synonyms}
                </div>`;
        }).join("");

        resultsContainer.innerHTML = `
            <div class="word-card">
                <h1>${wordData.word.toUpperCase()}</h1>
                <p class="phonetic">${wordData.phonetic || ""}</p>
                <div id="audio-container"></div> 
                <hr>
                ${meaningHTML}
            </div>`;

        const audioObj = wordData.phonetics.find(p => p.audio !== ""); 
        if (audioObj) {
            const playBtn = document.createElement("button");
            playBtn.textContent = "🔊 Play Pronunciation";
            playBtn.className = "audio-btn";
            playBtn.onclick = () => new Audio(audioObj.audio).play(); 
            document.querySelector("#audio-container").append(playBtn);
        }

        saveRecentSearches(cleaned);

    } catch (error) { 
        console.error("error fetching word data", error);
        resultsContainer.textContent = "The Sage’s gaze has been clouded. Please check your connection.";
    }
}

searchForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    const formData = new FormData(searchForm);
    const searchTerm = formData.get('textInput');
    if (!searchTerm) return;
    getWordData(searchTerm);
    searchForm.reset(); 
});

clearBtn.addEventListener('click', () => {
    searchForm.reset();             
    resultsContainer.innerHTML = ''; 
});

function cleanupInput(input) {
    return input.trim().toLowerCase().replace(/[^a-z\s-]/g,'');    
}

displayRecentSearches();
