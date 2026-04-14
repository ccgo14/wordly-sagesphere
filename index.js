const searchForm = document.querySelector("#search-form");
const resultscontainer = document.querySelector('#word-results');
const API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';
async function getuserinputdata(userinput) {
    try{
        const response = await fetch (`${API_URL}${userinput}`)
        if (!response.ok) {
            resultscontainer.textContent="The world is vast, but that word isn't on our map yet."
            return;
        }
        const data = await response.json()
        const word = data[0].word;

        const meaningHTML = wordDate.meanings.map(meaning => {

            const definitionHTML = meaning.definition
            .map(def =`<li>${def.definition}</li>`)
            .join(""); 
            return`
            <div class ="meaning-section">
               <h3>${meaning.partofSpeech}</h3>
               <ul>${definitionHTML}</ul>
               </div>
               `;
        }).join("");
        resultscontainer.innerHTML=`
        <div class ="word-card">
        <h1>${WordData.word.toUpperCase()}</h1>
        <p class="phonetic">${worddata.phonetic ||""}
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
    getuserinputdata(searchTerm)
}
});

