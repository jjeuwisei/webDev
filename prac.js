let arrayFoo = [3, 5, 222];

function arrayInOrder(arrayFoo)
{
    let stringFoo= "";
    for(let counter =0;counter <=arrayFoo.length -1; ++counter)
    {
       stringFoo += arrayFoo[counter]; 
    }
    return stringFoo;
}
function arrayReverse(arrayFoo)
{
  let stringFoo= "";
  for(let counter = arrayFoo.length-1; counter>=0 ; --counter)
  {
    stringFoo += arrayFoo[counter]; 
  }
  return stringFoo;
}
console.log(arrayInOrder(arrayFoo));
console.log(arrayReverse(arrayFoo));