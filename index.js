const divAdventure = document.querySelector('.adventure');
const action = document.querySelector('.action');
const comedy = document.querySelector('.comedy');
const input = document.querySelector('input');
const allOther = document.querySelector('.movie-section');
const userSearch = document.querySelector('.userSearch');
const error = document.getElementById('error');
const sun = document.getElementById('sun');
async function fetchMovies() {
    try {
        const response = await fetch('https://api.themoviedb.org/3/trending/movie/week?api_key=f3671a0066c2a9238245681450419be0');
        const response2 = await fetch('https://api.themoviedb.org/3/discover/movie?with_genres=28&sort_by=popularity.desc&api_key=f3671a0066c2a9238245681450419be0');
        const response3 = await fetch('https://api.themoviedb.org/3/discover/movie?with_genres=35&primary_release_date.gte=2020-01-01&sort_by=popularity.desc&api_key=f3671a0066c2a9238245681450419be0');
        if (!response.ok || !response2.ok || !response3.ok) {
            throw new Error("Could not fetch the data!");
        }
        const data = await response.json();


        //New movies
        data.results.forEach(el => {
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const year = el.release_date;
            const arr = year.split('-');
            const title = el.title;
            const div = document.createElement('div');
            div.classList.add('movie-card');
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            divAdventure.appendChild(div)
        });


        //Action movies
        const data2 = await response2.json();
        console.log(data2)
        data2.results.forEach((el => {
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            action.appendChild(div);
        }))

        //comedy movies
        const data3 = await response3.json();
        data3.results.forEach((el => {
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            comedy.appendChild(div);
        }))

    } catch (error) {
        console.error(error);
    }
}

async function userMovie(user) {
    try {
        user = user.trim();
        userSearch.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/search/movie?query=${user}&api_key=f3671a0066c2a9238245681450419be0`);
        if (!res.ok) {
            throw new Error("Error occured!");
        }
        const data = await res.json();
        if (!data.results || data.results.length === 0) {
            error.style.display = 'block';
        }
        else {
            error.style.display = 'none';
        }


        data.results.forEach((el => {
            console.log(el)
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');
            const div = document.createElement('div');
            div.classList.add('user-movie');
            if (el.poster_path !== null) {
                createImage(images, div);
                createDetails(title, div);
                createDetails(arr[0], div);
                userSearch.appendChild(div);
            }
        }))
    } catch (error) {
        console.error(error)
    }
}
let time;
input.addEventListener('input', (e) => {
    const inp = e.target.value.trim();
    clearTimeout(time);
    if (!inp) {
        error.style.display = 'none';
        allOther.style.display = 'block';
        userSearch.innerHTML = '';
        return;
    }
    time = setTimeout(() => {
        userMovie(inp);
        allOther.style.display = 'none';
    }, 400);
})


function createImage(source, container) {
    const img = document.createElement('img');
    img.src = source;
    container.appendChild(img);
}
function createDetails(info, container) {
    const p = document.createElement('p');
    p.innerHTML = info;
    container.appendChild(p);
}
fetchMovies();


//Theme change
const saved = localStorage.getItem('color-theme');
if (saved === 'true') {
    document.body.classList.add('themelight');
}
else {
    document.body.classList.remove('themelight');
}
sun.addEventListener('click', () => {
    const theme = document.body.classList.toggle('themelight');
    localStorage.setItem('color-theme', theme);
})



async function comedyReleaseDate(){
    try {
        comedy.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=35&primary_release_date.gte=2024-01-01&primary_release_date.lte=2025-12-31&sort_by=vote_average.desc&vote_count.gte=50&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(!el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            comedy.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}
async function adventureReleases(){
    try {
        divAdventure.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=12&primary_release_date.gte=2024-01-01&primary_release_date.lte=2025-12-31&sort_by=vote_average.desc&vote_count.gte=50&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(!el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            divAdventure.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}
async function actionRelease(){
    try {
        action.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=28&primary_release_date.gte=2024-01-01&primary_release_date.lte=2025-12-31&sort_by=vote_average.desc&vote_count.gte=50&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(!el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            action.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}


//Popular movies functions
async function comedyPopular(){
    try {
        comedy.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=35&sort_by=popularity.desc&vote_count.gte=100&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            comedy.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}

async function adventurePopular(){
    try {
        divAdventure.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=12&sort_by=popularity.desc&vote_count.gte=100&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            divAdventure.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}

async function actionPopular(){
    try {
        action.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=28&sort_by=popularity.desc&vote_count.gte=100&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            action.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}

//Top Rated movies functions
async function comedyTopRated(){
    try {
        comedy.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=35&sort_by=vote_average.desc&vote_count.gte=500&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            comedy.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}

async function adventureTopRated(){
    try {
        divAdventure.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=12&sort_by=vote_average.desc&vote_count.gte=500&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            divAdventure.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}

async function actionTopRated(){
    try {
        action.innerHTML = '';
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=28&sort_by=vote_average.desc&vote_count.gte=500&api_key=f3671a0066c2a9238245681450419be0`);
        const data = await res.json();
         data.results.forEach((el=>{
            const images = "https://image.tmdb.org/t/p/w500" + el.poster_path;
            const title = el.title;
            const year = el.release_date;
            const arr = year.split('-');

            const div = document.createElement('div');
            div.classList.add('movie-card');
            if(el.poster_path !== null){
            createImage(images, div);
            createDetails(title, div);
            createDetails(arr[0], div);
            action.appendChild(div);
            }
         }))

    } catch (error) {
        console.error(error);
    }
}

function loadAllMovies(){
    comedy.innerHTML = '';
    divAdventure.innerHTML = '';
    action.innerHTML = '';
    fetchMovies();
}

const options = document.querySelectorAll('.options ul li');
options.forEach((el=>{
    el.addEventListener('click', ()=>{
        options.forEach((el => el.classList.remove('clicked')));        
        el.classList.add('clicked');
        
        if(el.innerHTML === 'New Releases'){
            comedyReleaseDate();
            adventureReleases();
            actionRelease();
        }
        else if(el.innerHTML === 'Popular'){
            comedyPopular();
            adventurePopular();
            actionPopular();
        }
        else if(el.innerHTML === 'Top Rated'){
            comedyTopRated();
            adventureTopRated();
            actionTopRated();
        }
        else if(el.innerHTML === 'All Movies'){
            loadAllMovies();
            el.classList.remove('clicked');
        }
        else{
            console.log('Unknown filter option');
        }
    })
}))