let response: any = "42"

console.log(typeof response);

let numericLength: number = (response as string).length
// here we declear the response as any and then forcefully change the type to string that is called frocefully type assertion

type Book = {
  name: string
}

let bookString = '{"name":"the name of the book"}'
let bookObject = JSON.parse(bookString) as Book

console.log(bookObject);


try {
  
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
    
  }
  console.log("Error", error);
  
}

const data:unknown = "Chai aur code"
const strData: string = data as string
// strData.


type Role = "admin" | "user"

function rediractBasedOnRole(role: Role): void {
  if (role === "admin") {
    console.log("Redirating to admin dashboard");
    return
  }
  if (role === "user") {
    console.log("Redireact to the user deshboard");
    return
  }
  role
}


function neverReturn():never{
  while(true){}
}