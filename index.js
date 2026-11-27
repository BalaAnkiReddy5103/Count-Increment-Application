let counter=document.getElementById("counter")
let count=0
function IncBtn(){
    count+=1
    counter.textContent=count;
}
function DecBtn(){
    count-=1
    counter.textContent=count;

}
function RstBtn(){
    count=0
    counter.textContent=count;
}