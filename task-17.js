// Debounce Function
function debounce(fn, delay) {
    var timer;
    return function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        clearTimeout(timer);
        timer = setTimeout(function () { return fn.apply(void 0, args); }, delay);
    };
}
// Example function
function sayHello(name) {
    console.log("Hello", name);
}
// Create debounced function
var debouncedHello = debounce(sayHello, 1000);
// Example calls
debouncedHello("Rabby");
debouncedHello("Rabby");
debouncedHello("Rabby");
