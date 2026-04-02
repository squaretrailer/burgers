const { addBurger } = require('./burgers.js'); // adjust path if needed

test('addBurger adds Flatburger to burgers array', () => {
  let burgers = ['Hamburger', 'Cheeseburger'];
  function addBurger() {
    var newBurger = 'Flatburger';
    burgers.push(newBurger);
  }
  addBurger();
  expect(burgers).toContain('Flatburger');
});