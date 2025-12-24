type ChaiOrder = {
  type: string;
  sugar: number;
  strong: boolean;
};

function makeChai(order: ChaiOrder) {
  console.log(order);
}

function serveChai(order: ChaiOrder) {
  console.log(order);
}

interface TeaRecipe {
  water: number;
  milk: number;
}

// A class can implement an interface because an interface defines the shape of an object. Since TeaRecipe requires `water` and `milk`, the class must provide both properties to avoid errors.
// class MasalaChai implements TeaRecipe {
//   water = 100;
//   milk = 50;
// }

// type CupSize = "small" | "large"

// A class CANNOT implement this type because it is a union of values, not an object shape. The `implements` keyword works only with object-like types (interfaces or object types).

// So here CupSize is defined as an object type using an interface, and the union ("small" | "large") is wrapped inside a property.

// This makes it compatible with a class.
interface CupSize {
  size: "small" | "large";
}

class Chai implements CupSize {
  size: "small" = "small";
}

type Response = {
  ok: boolean
}

class myRes implements Response{
  ok: boolean = true
}

// ----------------------------------------------
type TeaType = "masala" | "ginger" | "lemon" // Literal type 

function orderChai (tea: TeaType) {
  console.log(tea); // it only take "masala" | "ginger" | "lemon" no other value
  
}

// ---------------------------------------------

type BaseChai = {teaLeaves: number}
type Extra = {masala: number}

type MasalaChai = BaseChai & Extra

const cup: MasalaChai = {
  teaLeaves: 3,
  masala: 2
}

// -------------------------------------

type User = {
  userName: string
  bio?: string // its the optional type like the user can give the bio or not 
}

const user1: User = {userName: "Trupti"}
const user2: User = {userName: "Ranjan", bio: "he is a boy"}

// ------------------------------------------

type Config = {
  readonly appName: string // So the readonly only took one value like if we give one value then we can't change the value of the variable
  version: number
}

const cfg: Config = {
  appName: "Playstore", // here we assign the Playstore to the appName so when we try to change the value it give the error
  version: 1.2
}

// cfg.appName = "Youtube" // So here the assName gives error because of the readonly