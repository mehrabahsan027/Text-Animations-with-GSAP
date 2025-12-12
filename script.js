 let h1 = document.querySelector('h1')
 
 let  headingText = h1.textContent


 let splittedText = headingText.split('')

  let textConnect = ""

  splittedText.forEach(function(elem){

   textConnect += `<span>${elem}</span>`

  })

  h1.innerHTML = textConnect

 console.log(h1.innerHTML);


 document.addEventListener("DOMContentLoaded", (event) => {

    gsap.from('h1 span', {
        y:80,
        opacity:0,
        duration:0.7,
        delay:0.5,
       
       
        
        stagger:0.15
    })
    
   });



 


 