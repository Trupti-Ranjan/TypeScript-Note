"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chaiFlavours = ["Masala", "Adrak"];
const chaiPrice = [10, 20];
const rating = [4.5, 6.7];
const menu = [
    { name: "Masala", price: 15 },
    { name: "Adrak", price: 25 },
];
const cities = ["BBSR", "Delhi"]; // here we cant modify the array because of the readonly propertirs
// cities.push("Mumbai") // so we cant use the push method here because of the readonly properties
const table = [
    [1, 2, 3],
    [4, 5, 6],
];
//------------Tuple---------------
let chaiTupple;
chaiTupple = ["Masala", 20];
// chaiTupple = [20, "masala"] // Here we have to keep the order in formate of string and number
let chaiInfo; // So here we can provide the boolean value or not that's why we define the boolean like this boolean?
chaiInfo = ["trupti", 30];
const loaction = [25.34, 43.54]; // Here we cant modify the value 
//Named tuple
const chaiItems = ["Masala", 30];
var CupSize;
(function (CupSize) {
    CupSize[CupSize["SMALL"] = 0] = "SMALL";
    CupSize[CupSize["MEDIUM"] = 1] = "MEDIUM";
    CupSize[CupSize["LARGE"] = 2] = "LARGE";
})(CupSize || (CupSize = {}));
const size = CupSize.LARGE;
var Status;
(function (Status) {
    Status[Status["PENDING"] = 100] = "PENDING";
    Status[Status["SERVED"] = 101] = "SERVED";
    Status[Status["CANCELLED"] = 102] = "CANCELLED"; // Here the value might be 102
})(Status || (Status = {}));
var ChaiType;
(function (ChaiType) {
    ChaiType["MASALA"] = "masala";
    ChaiType["GINGER"] = "ginger";
})(ChaiType || (ChaiType = {}));
function makeChai(type) {
    console.log(`Making ${type}`);
}
makeChai(ChaiType.GINGER);
// makeChai("ginger")// we can't do that here
var RandomEnum;
(function (RandomEnum) {
    RandomEnum[RandomEnum["ID"] = 1] = "ID";
    RandomEnum["NAME"] = "Trupti";
})(RandomEnum || (RandomEnum = {}));
var Sugar;
(function (Sugar) {
    Sugar[Sugar["LOW"] = 1] = "LOW";
    Sugar[Sugar["MEDIUM"] = 2] = "MEDIUM";
    Sugar[Sugar["HIGH"] = 3] = "HIGH";
})(Sugar || (Sugar = {}));
const s = Sugar.HIGH;
let t = ["Chai", 10];
t.push("extra"); // here its a tuple but we can push it because at the end it conver to the array andd array have the funciton that is called push 
//# sourceMappingURL=arrayEnum.js.map