"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function makeChai(type, cups) {
    console.log(`Making ${cups} cups of ${type}`);
}
makeChai("Masala chai", 2);
// ======================================
function getChaiPrice() {
    // so here we define number after the function that means when the function process the data and return data should be number otherwise it will give the error / warning
    return 25;
}
// ----------------------------------------
function makeOrder(order) {
    // here the function may be return string or null
    if (!order)
        return null;
    return order;
}
// ----------------------------------------
function logChai() {
    // here the logChai don't return anyvalue that's why we define void
    console.log("Chai is ready");
}
// ----------------------------------------
// function orderChai(type?: string){
// }
function orderChai(type = "Masala") { }
// ---------------------------------------
function createChai(order) {
    return 5;
}
//# sourceMappingURL=functionTs.js.map