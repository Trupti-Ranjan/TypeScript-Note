"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let variable = 23; // It will accept both the value
let apiRequestStatus = "Pending";
let airLineSeat = "asile";
console.log(airLineSeat); // here the output should be `asile`
airLineSeat = "middel";
let orders = ["12", "10", "23", "45"];
let currentOrder; // here the datatype of the currentOrder is any so it will accept any value
for (let order of orders) {
    if (order === "23") {
        currentOrder = order;
        break;
    }
}
console.log(currentOrder);
//# sourceMappingURL=unionAndany.js.map