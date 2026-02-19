const myPromise = new Promise((resolve, reject) => {
    let marks = 33;
    if (marks > 33) {
        resolve("Pass");
    } else {
        reject("Promise rejected!");
    }
});
const f1 = async() =>{
    try{
    const msg = await myPromise;
    console.log(msg);
}
catch(error){
    console.log("Some error occured, " + error);
}
f1();

const getData =async()=>{
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
     
     } }catch(error){
        console.log("Some error occured, ");
getData();




//myPromise
  //  .then((message) => {   console.log(message); })
    //.catch((error) => { console.log("Some error occured, " + error); });

