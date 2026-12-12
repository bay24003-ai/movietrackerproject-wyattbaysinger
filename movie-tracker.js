let movies = JSON.parse(localStorage.getItem("movies")) || [];

const movieForm = document.querySelector("#movieForm");
const movieList = document.querySelector("#movieList");

const totalMovies = document.querySelector("#totalMovies");
const watchedMovies = document.querySelector("#watchedMovies");
const watchListCount = document.querySelector("#watchListCount");

movieForm.addEventListener("submit", addMovie);

document
  .querySelector("#showWatchlist")
  .addEventListener("click", showWatchlist);

document
  .querySelector("#showAll")
  .addEventListener("click", displayMovies);

function addMovie(event) {
  event.preventDefault();

  const title = document.querySelector("#title").value;
  const genre = document.querySelector("#genre").value;
  const rating = document.querySelector("#rating").value;

  if (title.trim() === "") {
    alert("Please enter a movie title.");
    return;
  }

  const movie = {
    title: title,
    genre: genre,
    rating: rating,
    watched: false
  };

  movies.push(movie);

  saveMovies();
  displayMovies();
  movieForm.reset();
}

function displayMovies() {
  movieList.innerHTML = "";

  movies.forEach((movie, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    let status = "";

    if (movie.watched) {
      status = "✅ Watched";
    } else {
      status = "🎥 Watchlist";
    }

    card.innerHTML = `
      <h3>${movie.title}</h3>
      <p><strong>Genre:</strong> ${movie.genre}</p>
      <p><strong>Rating:</strong> ${movie.rating} ⭐</p>
      <p>${status}</p>

      <button class="watch-btn" data-index="${index}">
        Mark Watched
      </button>

      <button class="delete-btn" data-index="${index}">
        Delete
      </button>
    `;

    movieList.appendChild(card);
  });

  addButtonEvents();
  updateStats();
}

function addButtonEvents() {
  const watchButtons = document.querySelectorAll(".watch-btn");

  watchButtons.forEach(button => {
    button.addEventListener("click", () => {
      toggleWatched(button.dataset.index);
    });
  });

  const deleteButtons = document.querySelectorAll(".delete-btn");

  deleteButtons.forEach(button => {
    button.addEventListener("click", () => {
      deleteMovie(button.dataset.index);
    });
  });
}

function toggleWatched(index) {
  movies[index].watched = !movies[index].watched;

  saveMovies();
  displayMovies();
}

function deleteMovie(index) {
  movies.splice(index, 1);

  saveMovies();
  displayMovies();
}

function showWatchlist() {
  movieList.innerHTML = "";

  const watchlist = movies.filter(movie => !movie.watched);

  watchlist.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${movie.title}</h3>
      <p><strong>Genre:</strong> ${movie.genre}</p>
      <p><strong>Rating:</strong> ${movie.rating} ⭐</p>
      <p>🎥 Watchlist</p>
    `;

    movieList.appendChild(card);
  });
}

function updateStats() {
  totalMovies.textContent = movies.length;

  const watched = movies.filter(movie => movie.watched).length;
  const watchlist = movies.filter(movie => !movie.watched).length;

  watchedMovies.textContent = watched;
  watchListCount.textContent = watchlist;
}

function saveMovies() {
  localStorage.setItem("movies", JSON.stringify(movies));
}

displayMovies();