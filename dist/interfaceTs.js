"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function makeChai(order) {
    console.log(order);
}
function serveChai(order) {
    console.log(order);
}
class Chai {
    size = "small";
}
class myRes {
    ok = true;
}
function orderChai(tea) {
    console.log(tea); // it only take "masala" | "ginger" | "lemon" no other value
}
const cup = {
    teaLeaves: 3,
    masala: 2
};
const user1 = { userName: "Trupti" };
const user2 = { userName: "Ranjan", bio: "he is a boy" };
const cfg = {
    appName: "Playstore", // here we assign the Playstore to the appName so when we try to change the value it give the error
    version: 1.2
};
// cfg.appName = "Youtube" // So here the assName gives error because of the readonly
//# sourceMappingURL=interfaceTs.js.map