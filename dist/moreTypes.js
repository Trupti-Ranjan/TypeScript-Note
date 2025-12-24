"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let response = "42";
console.log(typeof response);
let numericLength = response.length;
let bookString = '{"name":"the name of the book"}';
let bookObject = JSON.parse(bookString);
console.log(bookObject);
try {
}
catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
    console.log("Error", error);
}
const data = "Chai aur code";
const strData = data;
function rediractBasedOnRole(role) {
    if (role === "admin") {
        console.log("Redirating to admin dashboard");
        return;
    }
    if (role === "user") {
        console.log("Redireact to the user deshboard");
        return;
    }
    role;
}
function neverReturn() {
    while (true) { }
}
//# sourceMappingURL=moreTypes.js.map