let myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Operation Successful");
    } else {
        reject("Operation Failed");
    }
});

// Handling the promise
myPromise
    .then(result => console.log(result))
    .catch(error => console.log(error));

    let promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Data received after 2 seconds");
    }, 2000);
});

promise.then(data => console.log(data));