function sortearNumeros(){
    const min =Math.ceil(document.querySelector(".input-min").value)
    const max = Math.floor(document.querySelector(".input-max").value)
    const inputResult = document.querySelector(".input-result")


    const result = Math.floor(Math.random() * (max - min + 1)) + min;
    inputResult.value = result

   
  
}
document.querySelector("button").addEventListener("click", sortearNumeros)

