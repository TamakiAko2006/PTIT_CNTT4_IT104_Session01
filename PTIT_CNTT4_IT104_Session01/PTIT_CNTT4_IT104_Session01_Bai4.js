function checkParity(number) {
  if (typeof number !== 'number' || isNaN(number)) {
    return `${number} not is number`;
  }
  
  if (number % 2 === 0) {
    return `${number} is an even number`;
  } else {
    return `${number} is odd`;
  }
}


console.log(checkParity('a'));    
console.log(checkParity(10));    
console.log(checkParity(7));      