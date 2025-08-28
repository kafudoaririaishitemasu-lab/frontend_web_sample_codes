// const url = 'https://api.restful-api.dev/object';
// let ul = document.querySelector("ul");

// async function api(){
//     let response = await fetch(url)
//     .then()
//     ;
    

//     const data = await response.json();


//     console.log(data);

//     data.forEach(function(res){
//         let li = document.createElement("li");
//         li.innerHTML = `${res.name}`;
//         ul.append(li);
//     })
// }

// api();


//let body = document.querySelector("body");
const base_url = "https://image.tmdb.org/t/p/w500/";
let movie_url='https://api.themoviedb.org/3/discover/movie?api_key=aa18d6ffea9210eab726489be271db28';


async function get_Movie(){
    const response = await fetch(movie_url);
    const data = await response.json();
    console.log(data);
    data.results.forEach(function(res){
        let div = document.createElement("div");
        let img = document.createElement("img");
        let h2 = document.createElement("h2");
        let p = document.createElement("p");
        img.src = `${base_url + res.poster_path}`;
        h2.innerHTML = `${res.title}`;
        p.innerHTML = `${res.overview}`

        div.append(img,h2,p);
        body.append(div);
        console.log(data);
    });
}
get_Movie();