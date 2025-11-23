let movies = [];


let howMany = prompt("How many movies do you want to add?");
howMany = Number(howMany);

for (let i = 0; i < howMany; i = i + 1) {

    let name = prompt("What is the name of movie " + (i + 1) + "?");


    let rate = prompt("Give " + name + " a score between 1 and 5");

    let movie = {title: name, rating: Number(rate)};

    movies.push(movie);
}


movies.sort(function(a, b) {
    return b.rating - a.rating;
});


let bestMovie = movies[0];


let list = document.getElementById("movies");
for (let movie of movies) {
    let item = document.createElement("li");
    item.textContent = movie.title + " (Score: " + movie.rating + ")";
    list.appendChild(item);
}


let best = document.getElementById("best");
best.textContent = "The best movie is: " + bestMovie.title + " with score " + bestMovie.rating;
