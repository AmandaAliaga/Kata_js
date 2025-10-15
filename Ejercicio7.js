// Completa la función que tomando dos números como argumento devuelva el más alto.

function getMaxNumber(numberOne , numberTwo) {
  if (numberOne < numberTwo){
    return(numberTwo);
  }
  else {
    return(numberOne)
  }
}

console.log(getMaxNumber(3, 9));
