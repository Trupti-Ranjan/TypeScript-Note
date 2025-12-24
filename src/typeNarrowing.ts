function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `Making ${kind} chai....`;
  }
  return `Chai order: ${kind}`;
}

function serveChai(msg?: string) {
  if (msg) {
    return `Serving ${msg}`;
  }
  return `Serving default normal chai`;
}

function orderChai(size: "small" | "medium" | "large" | number) {
  // this is called exestive check
  if (size === "small") {
    return `Small cutting chai`;
  }
  if (size === "medium" || size === "large") {
    return `make extra chai`;
  }

  return `chai order: ${size}`;
}

class KulhadChai {
  serve() {
    return `Serving Kulhad Chai`;
  }
}

class Cutting {
  serve() {
    return `Serving Cutting Chai`;
  }
}

function serve(chai: KulhadChai | Cutting) {
  if (chai instanceof KulhadChai) {
    return chai.serve;
  }
}

type ChaiOrder = {
  type: string;
  sugar: number;
};

function isChaiOrder(obj: any): obj is ChaiOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveOrder(item: ChaiOrder | string) {
  if (isChaiOrder(item)) {
    return `Serving ${item.type} chai with ${item.sugar} sugar`;
  }
  return `serving custom chai: ${item}`;
}

type MasalaChai = {
  type: "masala";
  spicelevel: "number";
};
type GingerChai = {
  type: "ginger";
  spicelevel: "number";
};
type ElaichiChai = {
  type: "elaichi";
  spicelevel: "number";
};

type Chai = MasalaChai | GingerChai | ElaichiChai;

function makeChai(order: Chai) {
  switch (order.type) {
    case "masala":
      return `Masala Chai`;
      break;
    case "ginger":
      return `Ginger Chai`;
      break;
    case "elaichi":
      return `Elaichi Chai`;
      break
  }
}


// function isStringArray(arr: unknown): arr is string[]{
  
// }
