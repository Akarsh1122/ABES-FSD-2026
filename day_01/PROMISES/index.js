const myPromise = new Promise((resolve, reject) => {
    let marks = 33;
    if (marks > 33) {
        resolve("Pass");
    } else {
        reject("Promise rejected!");
    }
});

myPromise
    .then((message) => {   console.log(message); })
    .catch((error) => { console.log("Some error occured, " + error); });