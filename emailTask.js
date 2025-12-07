
const emailRegex =/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$/;

function isValidEmail(email) {
  return emailRegex.test(email);
}

console.log(isValidEmail("user@example.com"));           
console.log(isValidEmail("first.last+tag@sub.domain.co"));
console.log(isValidEmail("user..name@example.com"));
console.log(isValidEmail(".user@example.com"));     
console.log(isValidEmail("user@localhost"));             