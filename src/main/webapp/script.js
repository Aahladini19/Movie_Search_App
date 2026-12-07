
const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NDljNDYwOWQwMTJhZjI4NjIxMzMwNWQ1ZjE1YjVjNiIsIm5iZiI6MTc5NjY1MzgwOS45MTkwMDAxLCJzdWIiOiI2YjE2YzJmMWJmMzA2NjA4YWZkZTRjY2YiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.9TL05mwByrMTnzp2zwJHxuNSWHzgQ0c9Ivd36hxNREg";
const BASE_URL = "https://api.themoviedb.org/3";

const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieResults = document.getElementById("movieResults");

searchBtn.addEventListener("click", searchMovies);

async function searchMovies() {
    const movieName = movieInput.value.trim();

    if (movieName === "") {
        movieResults.innerHTML = "Please enter a movie name";
        return;
    }

    const URL = `${BASE_URL}/search/movie?query=${encodeURIComponent(movieName)}`;

    try {
        const response = await fetch(URL, {
            headers: {
                Authorization: `Bearer ${API_TOKEN}`,
                accept: "application/json"
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.status_message || "API request failed");
        }

        movieResults.innerHTML = "";

        if (data.results.length === 0) {
            movieResults.innerHTML = "No movies found!";
            return;
        }

        data.results.forEach(movie => {
            const poster = movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "";

            const card = document.createElement("div");
            card.className = "movie-card";

            card.innerHTML = `
                ${poster ? `<img src="${poster}" alt="${movie.title}">` : "<p>No poster available</p>"}
                <h3>${movie.title}</h3>
                <p>Release: ${movie.release_date || "Unknown"}</p>
                <p>Rating: ${movie.vote_average || "Not rated"}</p>
                <p>${movie.overview || "No description available"}</p>
            `;

            movieResults.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        movieResults.innerHTML = "Something went wrong. Check Console.";
    }
}
