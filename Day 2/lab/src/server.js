import app from "./app.js";

app.listen(3000, (error) => {
    if (error) {
        console.log('error in start server');
    } else {
        console.log("Server is running in port 3000 ....");
    }
})