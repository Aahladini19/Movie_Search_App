
const API_KEY = "http://www.omdbapi.com/?i=tt3896198&apikey=3bb1bc1b";

const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieResults = document.getElementById("movieResults");

searchBtn.addEventListener("click", searchMovies);

async function searchMovies() {

    const movieName = movieInput.value.trim();

    if (movieName === "") {
        alert("Please enter a movie name");
        return;
    }

    const URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(movieName)}`;

    try {

        const response = await fetch(URL);
        const data = await response.json();

        movieResults.innerHTML = "";

        if (data.Response === "True") {

            data.Search.forEach(movie => {

                const movieCard = document.createElement("div");
                movieCard.classList.add("movie-card");

                movieCard.innerHTML = `
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/300x400?text=No+Poster"}" alt="${movie.Title}">
                    <h3>${movie.Title}</h3>
                    <p>Year: ${movie.Year}</p>
                    <p>Type: ${movie.Type}</p>
                `;

                movieResults.appendChild(movieCard);

            });

        } else {

            movieResults.innerHTML = "<h2>No movies found!</h2>";

        }

    } catch (error) {

        console.log(error);
        movieResults.innerHTML = "<h2>Something went wrong!</h2>";

    }
}
