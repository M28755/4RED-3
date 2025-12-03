const searchInput = document.querySelector(`.searchbox`);
const searchBtn = document.querySelector(`.searchBtn`);
const nameListItems = document.querySelectorAll('.name-list li');
const searchResult = document.getElementById('search-result'); // new result box
//select the container where names are listed

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});


//make the search respond if the button is clicked
searchBtn.addEventListener(`click`, (e) => {
    e.preventDefault();//prevent reloading

    //to get the input entered to the search bar
    const query = searchInput.value.trim().toUpperCase();
    if (!query) return;

    let found = false;
    //loop to search names in the name-list
    nameListItems.forEach(item => {
        const existingTag = item.querySelector(`.here-tag`);
        if (existingTag) existingTag.remove()

        const name = item.textContent.trim().toUpperCase();
        if (name.includes(query)) {
            found = true;
            //highlight the name
            item.style.color = `blue`;
            //this add message to the screen whe some search name 
            // Append a non-destructive tag (no innerHTML replacement of whole text)
            const tag = document.createElement('span');
            tag.className = 'here-tag';
            tag.style.color = '#0dbd36';
            tag.style.marginLeft = '6px';
            tag.textContent = '(YOU ARE HERE)';
            item.appendChild(tag);
            //alert("${name} you are here");

            searchResult.innerHTML = `<h3 style="color:blue;">${item.textContent}</h3>`;
        } else {
            //reset other names
            item.style.color = `black`;


            //tent.trim();//remove old messages item.innerHTML = item.textCon

        }
    });
    if (!found) {
        alert("YOUR NAME IS'T HERE PLEASE CONTACT MICHAEL.");
    }
});