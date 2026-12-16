let count =0;
function incre(){

    count++;
    document.getElementById("count").innerText=count;


}

function decre(){
    count--;
    document.getElementById("count").innerText=count;
    
}

const counterValue=document.getElementById('counter')
let counter= 0;

const add = document.getElementById('add')

const remove = document.getElementById('remove')

const res= document.getElementById('reset')
add.addEventListener('click', function(){
 counter++;
 counterValue.innerText=counter;

    
})

remove.addEventListener('click', function(){
    counter--;
    counterValue.innerText=counter;

})

res.addEventListener('click', function(){
    counter=0;
    counterValue.innerText=counter;
    
})
