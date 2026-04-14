const searchForm = document.querySelector("#search-form");
const resultscontainer = document.querySelector('#wordresults');
console.log("container check:",resultscontainer);
const API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';
async function getwordData(userinput) {
    try{
        const response = await fetch (`${API_URL}${userinput}`)
        if (!response.ok) {
            resultscontainer.textContent="The world is vast, but that word isn't on our map yet."
            return;
        }
        const data = await response.json()
        const wordData = data[0];

        const meaningHTML = wordData.meanings.map(meaning => {

            const definitionHTML = meaning.definitions
            .map(def =>`<li>${def.definition}</li>`)
            .join(""); 
            return`
            <div class ="meaning-section">
               <h3>${meaning.partOfSpeech}</h3>
               <ul>${definitionHTML}</ul>
               </div>
               `;
        }).join("");
        resultscontainer.innerHTML=`
        <div class ="word-card">
        <h1>${wordData.word.toUpperCase()}</h1>
        <p class="phonetic">${wordData.phonetic ||""} </p>
        <hr>
        ${meaningHTML}
        </div>
        `;

} catch (error) { 
    console.error("error fetching user data",error);
    resultscontainer.textContent = "This word has eluded the Sage’s gaze. Please try another.";
}

}
searchForm.addEventListener('submit', (event) => {
event.preventDefault()
const searchTerm = event.target.elements.textInput.value;
if (searchTerm) {
    getwordData(searchTerm)
}
});

