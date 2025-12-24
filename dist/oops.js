"use strict";
// class Chai {
//   falvour: string;
//   price: number
Object.defineProperty(exports, "__esModule", { value: true });
//   // constructor(flavour: string, price: number){
//   //   this.falvour = flavour
//   //   this.price = price
//   // }
//   constructor(flavour: string){
//     this.falvour = flavour
//     console.log(this);
//   }
// }
// const masalaChia = new Chai("Ginger", 20)
// masalaChia.falvour = "Masala"
// Access Modifier
class Chai {
    flavour = "Masala"; // We can access everywhere 
    secreatIngredients = "Cardmom"; // We can access the private inside the class only 
    reveal() {
        return this.secreatIngredients; // By this we can access the private members
    }
}
class Shop {
    shopName = "Chai Corner"; // We can access the protected members inside the class or inheritance class 
}
class Branch extends Shop {
    getName() {
        return this.shopName; // By using thiss inheritance menthd we can also access the Branch
    }
}
const c = new Chai();
c.reveal(); // By this we can access the private members
//--------------------------------------
class Walet {
    #balance = 100; // this is the private memebers we can use the # for it 
    getBalance() {
        return this.#balance;
    }
}
const w = new Walet();
// class Cup{
//   readonly capacity
// }
//# sourceMappingURL=oops.js.map