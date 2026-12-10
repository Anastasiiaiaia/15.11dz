let counter = (function() {
    let value = 0;

    function increment() {
        value++;
    }

    function decrement() {
        value--;
    }

    function getValue() {
        return value;
    }

    return {
        increment: increment,
        decrement: decrement,
        getValue: getValue
    };
})();

export const increment = counter.increment;
export const decrement = counter.decrement;
export const getValue = counter.getValue;