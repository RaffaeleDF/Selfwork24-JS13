/* Scrivi una funzione che permetta di stampare in console tutti i numeri da 1 a N:
N dovra’ rappresentare il parametro formale della funzione
tutti i numeri multipli di 3 siano sostituiti dalla stringa 'Fizz',
tutti i numeri multipli di 5 siano sostituiti dalla stringa 'Buzz'
e tutti i numeri multipli di 15 siano sostituiti dalla stringa 'fizzBuzz' */

function stampa (numeri){
  for(let i=1;i<=numeri;i++){
    console.log(i);
  }

  console.log("\n\n\n");

  for(let i=1;i<=numeri;i++){
    let j=i;
    
    if (i%15 == 0) j = 'FizzBuzz';
    else if (i%5 == 0)  j = 'Buzz';
    else if(i%3 == 0) j = 'Fizz';
    
    console.log(j);
    

  }

}

let num = 50;
stampa(num);
