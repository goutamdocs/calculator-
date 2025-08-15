

// //-------------------- BASIC CALCULATOR----------------

// const input = document.querySelector('#input-field');
// const buttons =  document.querySelectorAll("#calculator input[type='button']");

// buttons.forEach(button => {
//   button.addEventListener('click', () => {
//     let value = button.value
    
//     if (value==='AC') {
//       input.value="";
//     }
    
//     else if (value==='DEL') {
//       input.value=input.value.slice(0, -1);
//     }
    
//     else if (value==='=') {
//       try {
//         input.value=eval(input.value)
//       }
      
//       catch {
//         input.value='ERROR'
//       }
//     }
    
//     else {
//       input.value+=value;
//     }
    
//   });
// });







//---------------Scientific Calculator------------

let screen = document.querySelector('#screen');
let buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', (e)=>{
    let value = e.target.innerText;
    
    if (value==='AC') {
      screen.value="";
    }
    
    else if (value==='DEL') {
      screen.value=screen.value.slice(0, -1);
    }
    
    else if (value==='=') {
      try {
        screen.value=eval(screen.value);
      }
      catch  {
        screen.value='AREY BSDK CALCULATOR TO SAHI USE KARLE'
      }
    }
    
    else if (value==='pi') {
      screen.value+=Math.PI;
    }
    
    else if (value==='e') {
      screen.value+=Math.E;
    }
    else if (value==='sin') {
      screen.value=Math.sin(parseFloat(screen.value));
    }
    
    else if (value==='cos') {
      screes.value=Mate.cos(parseFloat(screen.value));
    }
    
    else if (value==='tan') {
      screen.value =Math.tan(parseFloat(screen.value));
    }
    
    else if (value==='log') {
      screen.value=Math.log10(parseFloat(screen.value));
    }
    
    else if (value==='root') {
      screen.value=Math.sqrt(parseFloat(screen.value));
    }
    
    else if (value==='x^y') {
      screen.value+='**';
    }
      
      else if (value==='X!') {
        let n = parseInt(screen.value);
        let fact = 1;
        for (let i = 1; i <= n; i++) fact *= i 
        screen.value = fact;  
      }
    
    else {
      screen.value+=value;
    }
    
    
  });
});





















































































