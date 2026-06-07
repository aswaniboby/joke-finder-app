let currentJoke = "";

async function getJoke() {

    const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
    );

    const data = await response.json();

    currentJoke =
        data.setup + " - " + data.punchline;

    document.getElementById("joke")
        .innerText = currentJoke;
}

function saveJoke() {

    let favorites =
        JSON.parse(localStorage.getItem("favorites"))
        || [];

    favorites.push(currentJoke);

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    displayFavorites();
}

function displayFavorites() {

    let favorites =
        JSON.parse(localStorage.getItem("favorites"))
        || [];

    let list =
        document.getElementById("favorites");

    list.innerHTML = "";

    favorites.forEach(joke => {

        let li =
            document.createElement("li");

        li.textContent = joke;

        list.appendChild(li);
    });
}

displayFavorites();