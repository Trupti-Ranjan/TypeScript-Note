const chai = {
  name: "masala chai",
  price: 20,
  isHot: true,
};

// {
//   name: string;
//   price: number;
//   isHot: boolean;
// }

let tea: {
  name: string;
  price: number;
  isHot: boolean;
};

tea = {
  name: "Ginger Tea",
  price: 25,
  isHot: true,
};

// ======================================

type Tea = {
  name: string;
  price: number;
  ingrediants: string[]; // Here we can give multiple value to one key
};

const adarakChai: Tea = {
  name: "Adrak Chai",
  price: 25,
  ingrediants: ["ginger", "tea leaves"],
};

// =====================================================

type Cup = { size: string };
let smallCup: Cup = { size: "200ml" };

let bigCup = { size: "500ml", material: "steel" };

smallCup = bigCup;

// ======================================================

type Brew = { brewTime: number };
const coffee = { brewTime: 5, beans: "Arabica" };
const chaiBrew: Brew = coffee;

// ----------------------------

type User = {
  username: string;
  password: string;
};

const user1: User = {
  username: "chaicode",
  password: "123",
};

// -------------------------------------------

// spliting method of the object

type Item = { name: string; quantity: number };
type Address = { street: string; pin: number };

type Order = {
  id: string;
  Items: Item[];
  address: Address;
};

// ---------------------------------------------

// type Chai = {
//   name: string;
//   price: number;
//   isHot: Boolean
// }

// const updateChai = (updates: Partial<Chai>) => {
//   console.log("Updateing chai with", updates)
// }

// updateChai({price: 25}) // here the updateChai is partial so that we can define all the value to it's key value or we can also give one value or two value nothing mater
// updateChai({isHot: true})
// updateChai({}) // we can pass empty object but it make give problem

// ===================================

type ChaiOrder = {
  name?: string;
  quantity: number;
};

const placeOrder = (order: Required<ChaiOrder>) => {
  console.log(order);
};

placeOrder({
  //Here we make the placeOrder Required so that we have to define both name and quantity
  name: "Masala chai",
  quantity: 2,
});

// =======================================

type Chai = {
  name: string;
  price: number;
  isHot: boolean;
  ingrediants: string[];
};

type BasicChaiInfo = Pick<Chai, "name" | "price">; // Here the working purpose of the Pick would be, like which property we want to use like here the `BasicChaiInfo` have two property of the chai that is name and price

const chaiInfo: BasicChaiInfo = {
  name: "Lemon Tea",
  price: 30,
};

type ChaiNew = {
  name: string;
  price: number;
  isHot: boolean;
  secretIngrediants: string;
};

type publicChai = Omit<ChaiNew, "secretIngrediants">; // here the publicChai omit the secretIngrediants so whenever we want to use the publicChai as a type to any variable we dont need to use secretIngrediants

const chai1: publicChai = {
  name: "Masala Chai",
  price: 30,
  isHot: true,
};
