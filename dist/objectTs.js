"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
let tea;
tea = {
    name: "Ginger Tea",
    price: 25,
    isHot: true,
};
const adarakChai = {
    name: "Adrak Chai",
    price: 25,
    ingrediants: ["ginger", "tea leaves"],
};
let smallCup = { size: "200ml" };
let bigCup = { size: "500ml", material: "steel" };
smallCup = bigCup;
const coffee = { brewTime: 5, beans: "Arabica" };
const chaiBrew = coffee;
const user1 = {
    username: "chaicode",
    password: "123",
};
const placeOrder = (order) => {
    console.log(order);
};
placeOrder({
    //Here we make the placeOrder Required so that we have to define both name and quantity
    name: "Masala chai",
    quantity: 2,
});
const chaiInfo = {
    name: "Lemon Tea",
    price: 30,
};
const chai1 = {
    name: "Masala Chai",
    price: 30,
    isHot: true,
};
//# sourceMappingURL=objectTs.js.map