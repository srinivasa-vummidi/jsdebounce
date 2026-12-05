const input = document.querySelector<HTMLInputElement>("#debounceInput");

if (!input) {
   throw new Error("Could not find the debounce input");
}

const betterFunction = debounce(getData, 300);

input.addEventListener("keyup", betterFunction);

function getData(): void {
   console.log("Hello Debounce");
}

function debounce(this: any, func: () => void, delay: number): () => void {
   let timeoutId: number;
   let context: object | any = this, args = arguments as unknown as [];
   return () => {
       clearTimeout(timeoutId);
       timeoutId = setTimeout(() => func.apply(context, args), delay);
   };
}