

document.querySelector('button').addEventListener('click',(e)=>{
    e.preventDefault();
    
    const height = document.querySelector("#height").value;
    const weight = document.querySelector("#weight").value;

    document.querySelector("#results").innerHTML = (weight)/((height*height)/10000).toFixed(2);

})