const chaiFlavours: string[] = ["Masala", "Adrak"];
const chaiPrice: number[] = [10, 20];

const rating: Array<number> = [4.5, 6.7];
// =================================

type Chai = {
  name: string;
  price: number;
};
const menu: Chai[] = [
  { name: "Masala", price: 15 },
  { name: "Adrak", price: 25 },
];

const cities: readonly string[] = ["BBSR", "Delhi"]; // here we cant modify the array because of the readonly propertirs
// cities.push("Mumbai") // so we cant use the push method here because of the readonly properties

const table: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];


//------------Tuple---------------

let chaiTupple: [string, number];

chaiTupple = ["Masala", 20];
// chaiTupple = [20, "masala"] // Here we have to keep the order in formate of string and number

let chaiInfo: [string, number, boolean?]; // So here we can provide the boolean value or not that's why we define the boolean like this boolean?
chaiInfo = ["trupti", 30];

const loaction: readonly [number, number] = [25.34, 43.54] // Here we cant modify the value 

//Named tuple
const chaiItems: [name: string, price: number] = ["Masala", 30]

enum CupSize {
  SMALL,
  MEDIUM,
  LARGE
}

const size = CupSize.LARGE

enum Status { // in enum we can define the value to the variable
  PENDING = 100, // here we define the value of the variable PENDING 
  SERVED, // But here we dont so that the enum automaticallly deifine the value of SERVED like 101
  CANCELLED // Here the value might be 102
}

enum ChaiType { // When we define the enum try to put single type value like only string so all the value should be only string and when only number all the value should be only number its not necessary but a standard pratice  
  MASALA = "masala",
  GINGER = "ginger",
}

function makeChai(type: ChaiType){
  console.log(`Making ${type}`);
}

makeChai(ChaiType.GINGER)
// makeChai("ginger")// we can't do that here

enum RandomEnum {
  ID = 1,
  NAME = "Trupti"
}

const enum Sugar { // Here we cant change the value after the decalaration 
  LOW = 1, 
  MEDIUM = 2, 
  HIGH = 3
}

const s = Sugar.HIGH

let t: [string, number] = ["Chai", 10] 
t.push("extra") // here its a tuple but we can push it because at the end it conver to the array andd array have the funciton that is called push 
