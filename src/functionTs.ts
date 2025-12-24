function makeChai(type: string, cups: number) {
  console.log(`Making ${cups} cups of ${type}`);
}

makeChai("Masala chai", 2);

// ======================================

function getChaiPrice(): number {
  // so here we define number after the function that means when the function process the data and return data should be number otherwise it will give the error / warning
  return 25;
}

// ----------------------------------------

function makeOrder(order: string): string | null {
  // here the function may be return string or null
  if (!order) return null;
  return order;
}

// ----------------------------------------

function logChai(): void {
  // here the logChai don't return anyvalue that's why we define void
  console.log("Chai is ready");
}

// ----------------------------------------

// function orderChai(type?: string){

// }

function orderChai(type: string = "Masala") {}

// ---------------------------------------

function createChai(order: {
  type: string;
  sugar: number;
  size: "small" | "large";
}): number {
  return 5;
}
