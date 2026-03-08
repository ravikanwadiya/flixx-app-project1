const apiURL = "https://api.themoviedb.org/3/";
const apiKey =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZjAwYjRmZWVlOTgxZDRiNjNhMWExMDMxOTkyMWI2MyIsIm5iZiI6MTc3Mjc5NTQ4Mi42MTY5OTk5LCJzdWIiOiI2OWFhYjY1YTU1MTE1NTM4YmE5OTg1ZWQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.y9GB9ItxDK5lYjn9MzQRX1i6eeiu9anqTiNN-lRbSwM";
let page = 1;
const totalResults = null;
const totalPages = null;
function showSpinner() {
  const spinnerEl = document.querySelector(".spinner");
  spinnerEl.classList.add("show");
}
function hideSpinner() {
  const spinnerEl = document.querySelector(".spinner");
  spinnerEl.classList.remove("show");
}
function highlightActiveLink() {
  const navLinks = Array.from(document.querySelectorAll("header li a"));
  navLinks.forEach((link) => {
    if (link.getAttribute("href") == window.location.pathname) {
      link.classList.add("active");
    }
  });
}
async function fetchAPIData(endpoint) {
  showSpinner();
  const response = await fetch(`${apiURL}${endpoint}`, {
    headers: { Authorization: "Bearer " + apiKey },
  });
  const data = await response.json();
  hideSpinner();
  return data;
}
async function displayPopularMovies() {
  const endpoint = "movie/popular";
  const data = await fetchAPIData(endpoint);
  const movieInnerHTML = data.results.reduce((acc, movie) => {
    return (
      acc +
      `<div class="card">
          <a href=${"movie-details.html?id=" + movie.id}>
            <img
              src=${"https://image.tmdb.org/t/p/w500/" + movie.poster_path}
              class="card-img-top"
              alt=${movie.title}
            />
          </a>
          <div class="card-body">
            <h5 class="card-title">${movie.title}</h5>
            <p class="card-text">
              <small class="text-muted">Release: ${movie.release_date}</small>
            </p>
          </div>
        </div>`
    );
  }, "");
  const popularMovies = document.getElementById("popular-movies");
  popularMovies.innerHTML = movieInnerHTML;
}
async function displayNowPlayingMovies() {
  const endpoint = "movie/now_playing";
  const data = await fetchAPIData(endpoint);
  const movieInnerHTML = data.results.reduce((acc, movie) => {
    return (
      acc +
      `<div class="card swiper-slide">
          <a href=${"movie-details.html?id=" + movie.id}>
            <img
              src=${"https://image.tmdb.org/t/p/w500/" + movie.poster_path}
              class="card-img-top"
              alt=${movie.title}
            />
          </a>
          <div class="card-body">
            <h4 class="card-title">
                <i class="fas fa-star text-secondary"></i> ${movie.vote_average.toPrecision(2)}/10
              </h4>
          </div>
        </div>`
    );
  }, "");
  const nowPlayingContainer = document.querySelector(
    ".sectoin-container .swiper .swiper-wrapper",
  );
  nowPlayingContainer.innerHTML = movieInnerHTML;
  initSwiper();
}
function initSwiper() {
  const swiper = new Swiper(".swiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    freeMode: true,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    breakpoints: {
      500: {
        slidesPerView: 2,
      },
      700: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 4,
      },
    },
  });
}
async function displayMovieDetails() {
  const urlSearchParams = new URLSearchParams(window.location.search);
  const id = urlSearchParams.get("id");
  const data = await fetchAPIData("movie/" + id);
  console.log(data);
  const str = `
  <div style="background-image: url('https://image.tmdb.org/t/p/original${data.backdrop_path}'); background-size: cover; background-position: center center; background-repeat: no-repeat; height: 100vh; width: 100vw; position: absolute; top: 0px; left: 0px; z-index: -1; opacity: 0.1;"></div>
  <div class="details-top">
          <div>
            <img
              src=${"https://image.tmdb.org/t/p/w500/" + data.poster_path}
              class="card-img-top"
              alt=${data.title}
            />
          </div>
          <div class="paper">
            <div class="paper-1">
              <h2>${data.title}</h2>
            </div>
            <p>
              <i class="fas fa-star text-primary"></i>
              ${data.vote_average} / 10
            </p>
            <br>
            <p class="text-muted">Release Date: ${data.release_date}</p>
            <br>
            <p>
              ${data.overview}
            </p>
            <br>
            <h5>Genres</h5>
            <ul class="list-group">
              ${data.genres.reduce((acc, genre) => acc + `<li>${genre.name}</li>`, "")}
            </ul>
            <a href=${data.homepage} target="_blank" class="btn">Visit Movie Homepage</a>
          </div>
        </div>
        <div class="details-bottom">
          <h2>Movie Info</h2>
          <ul>
            <li><span class="text-secondary">Budget:</span> ${"$" + data.budget}</li>
            <li><span class="text-secondary">Revenue:</span> ${"$" + data.revenue}</li>
            <li><span class="text-secondary">Runtime:</span> ${data.runtime} minutes</li>
            <li><span class="text-secondary">Status:</span> ${data.status}</li>
          </ul>
          <h4>Production Companies</h4>
          <div class="list-group">${data.production_companies.map((company) => company.name)}</div>
        </div>`;
  const movieDetailContainer = document.getElementById("movie-details");
  movieDetailContainer.innerHTML = str;
}
async function displayPopularTVShows() {
  const endpoint = "tv/popular";
  const data = await fetchAPIData(endpoint);
  const tvInnerHTML = data.results.reduce((acc, tv) => {
    return (
      acc +
      `<div class="card">
          <a href=${"tv-details.html?id=" + tv.id}>
            <img
              src=${"https://image.tmdb.org/t/p/w500/" + tv.poster_path}
              class="card-img-top"
              alt=${tv.title}
            />
          </a>
          <div class="card-body">
            <h5 class="card-title">${tv.name}</h5>
            <p class="card-text">
              <small class="text-muted">Air Date: ${tv.first_air_date}</small>
            </p>
          </div>
        </div>`
    );
  }, "");
  const popularTV = document.getElementById("popular-tv-shows");
  popularTV.innerHTML = tvInnerHTML;
}
async function displayTVShowDetails() {
  const urlSearchParams = new URLSearchParams(window.location.search);
  const id = urlSearchParams.get("id");
  const data = await fetchAPIData("tv/" + id);
  console.log(data);
  const str = `
  <div style="background-image: url('https://image.tmdb.org/t/p/original${data.backdrop_path}'); background-size: cover; background-position: center center; background-repeat: no-repeat; height: 100vh; width: 100vw; position: absolute; top: 0px; left: 0px; z-index: -1; opacity: 0.1;"></div>
  <div class="details-top">
          <div>
            <img
              src=${"https://image.tmdb.org/t/p/w500/" + data.poster_path}
              class="card-img-top"
              alt=${data.name}
            />
          </div>
          <div class="paper">
            <div class="paper-1">
              <h2>${data.name}</h2>
            </div>
            <p>
              <i class="fas fa-star text-primary"></i>
              ${data.vote_average.toPrecision(2)} / 10
            </p>
            <br>
            <p class="text-muted">Release Date: ${data.last_air_date}</p>
            <br>
            <p>
              ${data.overview}
            </p>
            <br>
            <h5>Genres</h5>
            <ul class="list-group">
              ${data.genres.reduce((acc, genre) => acc + `<li>${genre.name}</li>`, "")}
            </ul>
            <a href=${data.homepage} target="_blank" class="btn">Visit Show Homepage</a>
          </div>
        </div>
        <div class="details-bottom">
          <h2>Show Info</h2>
          <ul>
            <li><span class="text-secondary">Number Of Episodes:</span> ${data.number_of_episodes}</li>
            <li><span class="text-secondary">Last Episode To Air:</span> ${data.last_episode_to_air.name} minutes</li>
            <li><span class="text-secondary">Status:</span> ${data.status}</li>
          </ul>
          <h4>Production Companies</h4>
          <div class="list-group">${data.production_companies.map((company) => company.name)}</div>
        </div>`;
  const movieDetailContainer = document.getElementById("movie-details");
  movieDetailContainer.innerHTML = str;
}
async function showSearchResult() {
  const urlSearchParams = new URLSearchParams(window.location.search);
  const query = urlSearchParams.get("search-term");
  const type = urlSearchParams.get("type");
  const data = await fetchAPIData(`search/${type}?query=${query}&page=${page}`);
  console.log(data);
  const searchHeading = document.getElementById("search-title");
  searchHeading.textContent = `${data.results.length} OF ${data.total_results} RESULTS FOR ${query}`;
  const searchResultContainer = document.getElementById("search-results");
  searchResultContainer.innerHTML = data.results.reduce(
    (acc, result) =>
      acc +
      `<div class="card">
          <a href=${type == "movie" ? "movie-details.html?id=" + result.id : "tv-details.html?id=" + result.id}>
            <img
              src=${"https://image.tmdb.org/t/p/w500/" + result.poster_path}
              class="card-img-top"
              alt=${result.title}
            />
          </a>
          <div class="card-body">
            <h5 class="card-title">${type == "movie" ? result.title : result.name}</h5>
            <p class="card-text">
              <small class="text-muted">${type == movie ? "Release Date" : "Air Date"}: ${type == "movie" ? result.release_date : result.first_air_date}</small>
            </p>
          </div>
        </div>`,
    "",
  );
  const pageCounterDiv = document.getElementById("page-counter");
  pageCounterDiv.textContent = `Page ${page} Of ${data.total_pages}`;
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  if (page == 1) {
    prevBtn.disabled = true;
    nextBtn.addEventListener("click", () => {
      ++page;
      showSearchResult();
    });
    prevBtn.addEventListener("click", () => {
      --page;
      showSearchResult();
    });
  } else {
    prevBtn.disabled = false;
  }
  if (page == data.total_pages) nextBtn.disabled = true;
  else {
    nextBtn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  highlightActiveLink();
  switch (window.location.pathname) {
    case "/":
      displayPopularMovies();
      displayNowPlayingMovies();
      break;
    case "/movie-details.html":
      displayMovieDetails();
      break;
    case "/shows.html":
      displayPopularTVShows();
      break;
    case "/tv-details.html":
      displayTVShowDetails();
      break;
    case "/search.html":
      showSearchResult();
      break;
  }
});
