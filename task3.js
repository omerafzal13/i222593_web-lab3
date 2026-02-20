
let movies = [];


function addMovie(title, director, genre, year) {
  movies.push({
    title: title,
    director: director,
    genre: genre,
    year: year
  });
}


function listMovies() {
  let output = "";

  for (let i = 0; i < movies.length; i++) {
    output += movies[i].title + " (" + movies[i].year + ") - " +
              movies[i].director + " | " +
              movies[i].genre + "\n";
  }

  console.log(output);
}

function searchByDirector(director) {
  let result = [];

  for (let i = 0; i < movies.length; i++) {
    if (movies[i].director === director) {
      result.push(movies[i]);
    }
  }

  return result;
}


function searchByGenre(genre) {
  let result = [];

  for (let i = 0; i < movies.length; i++) {
    if (movies[i].genre === genre) {
      result.push(movies[i]);
    }
  }

  return result;
}

addMovie("hateful 8", "christopher nolan", "sci-fi", 2010);
addMovie("fargo", "martin scorcese", "sci-fi", 2014);
addMovie("pulp fiction", "quentin tarantino", "crime", 1994);

listMovies();

console.log(searchByDirector("christopher nolan"));
console.log(searchByGenre("sci-fi"));