/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = (init) => {
    let current = init;
    return {
        increment: () => ++current,
        decrement: () => --current,
        reset: () => (current = init)
    }
}
g
const counter = createCounter(5);
console.log(counter.increment()); 
console.log(counter.reset());    
console.log(counter.decrement()); 

const counter2 = createCounter(0);
console.log(counter2.increment()); 
console.log(counter2.increment()); 
console.log(counter2.decrement()); 
console.log(counter2.reset());     
console.log(counter2.reset());     


