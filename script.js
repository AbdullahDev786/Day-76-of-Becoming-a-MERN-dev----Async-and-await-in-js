console.log("###########  LEARNING ABOUT ASYNC AND AWAIT IN JAVASCRIPT ###########")

// async await special syntax hai promises k saath work krny k liye. .then() use krny sy behtar hai k ap async and await use kro

// async laganay k js is function ko background mein bhej dy ga, ab ye function background mein chaly ya na chaly lakin wo isko background mein bhej dy ga or agli saari script ko run kr dy ga.
// async function getData() {
//     // stimulate getting data from a server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 5000)
//     })
// }

// agar hum chahty hain k ab ye data ka wait kry to pehly to hum code ko ik async function mein wrap krna pray ga like this. agar hum await ko use krna chahty hain to humy async function k andar wrap krna lazmi hai. ab yaha per kya hoga k mainy main function run kiya jo k ik async function hai or us k andar mein data la rha hn getData() function sy jo k khud bhi async function hai to ye sb sy pehly main  function k consoles chala dy ga then jaha hum ny await getData() use kiya hai waha per wait kry ga jb tk k getData() pori trah sy run nhi ho jata and then wo await k agey code run kryga. ** ab agar hum is main function k andar await na use krty to same ye getData() ko background mein shift kr deta or agli script chalany lg jata
// async function main() {
//     console.log("Loading Modules codes")

//     console.log("DO something else")

//     console.log("Load Data")

//     let data = await getData()

//     console.log(data)

//     console.log("Process Data")

//     console.log("Task 2 Started")
// }

// main()



// ab ye data ik promise return kry ga qk humy nhi pata k data load hony mein kitna time lagyga or kia pata wo reject ho jaye ksi wja sy like network failed etc
// to agar hum chahty hain  k jb tk data a na jaye tb tk agey wala code na chaly to hum data.then() ka use kr skkty hain like thhis. qk data mein data getData() sy a rha hai jo k ik promise retunr krta hai
// ab aesa nhii hia k is trah ye work nhi krta but async await ko is liye introduce kiya gya k humy ye na krna pary qk ye aik callback approach hai jissy hum use nhi krna chahty actually hum .then() k andar aik callback hi chala rhy hain is liye isko avoid krny k liye hum async await ka use krty hain. async await data ka wait krny ka naya tareeqa hai
// data.then((value) => {

//     console.log(data)

//     console.log("Process Data")

//     console.log("Task 2 Started")
// })
















// FETCH API 
// async function getData() {
    // stimulate getting data from a server.  I am a dummy api from json placeholder

    // fetch aik promise return kr rha hai. hum fetch k saath await use kr rhy hain qk ye server sy reuqest kr rha hai data ki. fetch by default get reqeust behjta hai we can pass others arguements like method(POST,GET,PUT,DELETE etc), headers, mode, cache, credentials, body, redirect, referrerPolicy etc
    // let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    // and hum data ko json format mein convert kr rhy hain jis per time lgta hai so hum is k saath await use kr rhy hain. ye bhi ik promise return krta hai. hamary pas yaha do promises hain aik data lany ka promise or ik data ko json format mein convert krny ka promise
    // .json use krny sy data json mein ata hai jo k jaavscript object hai lakin hum chahy to x.text() use kr k data string mein bhi ly skty hai but in most of cases we will use only .json()
    // let data =await x.json()
    //   .then(response => response.json())
    //   .then(json => console.log(json))
    // return data
// }

// async function main() {
//     console.log("Loading Modules codes")

//     console.log("DO something else")

//     console.log("Load Data")

//     // ab agar yaha hum await hata dy to getData function background mein work krta rhy ga or agli script run hoti rhy gi or jasa hi data a jaye ga to wo humy mil jayega lakin await k begghair program agey chalta jaeyga data k liye ruky ga ni. mtlab await promise k settle hony ka wait kryga then agey move kryga. agar await use na kry to humy seedha promise pakra dy ga k bhai ye lo promise mujy ni farq parta reject hua ya resolve ya abhi tk pending hai. let understand settling of promises briefly:
//     // settle means resolve or reject // data aye ya na aye lakin success ya fail koi aik status a jana
//     // resolve means promise has settled successfully // data successfully a jana
//     // reject means promise has no settles successfully // koi error a jana or data na ana
//     let data = await getData()

//     console.log(data)

//     console.log("Process Data")

//     console.log("Task 2 Started")
// }
// main()




// Example POST request method implementation using fetch
// async function postData(url = "", data = {}) {
//     const response = await fetch(url, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify(data),
//     });
//     return response.json()
// }
// postData("https://jsonplaceholder.typicode.com/posts", { answer: 24})

// async function postData() {
//     let x =  await fetch("https://jsonplaceholder.typicode.com/posts", {
//         method: "POST",
//         body: JSON.stringify({
//             title: "foo",
//             body: "bar",
//             userId: 1
//         }),
//         headers: {
//             "Content-Type": "application/json"
//         }
//     })
//     let data = await x.json()
//     return data
//     console.log(data)
// }
// postData()