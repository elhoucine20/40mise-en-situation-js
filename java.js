
function onloadd() {
    let div1 = document.getElementById('div1');

    div1.style.backgroundColor = "green";
} console.log(div1);



function onclik1() {
    let div2 = document.getElementById('div2');

    div2.style.backgroundColor = "red";
}
console.log(div2);

function onclikALL() {
    let all = document.getElementById('parente');
    all.style.backgroundColor = "green";
}


function changecontente(){
    let div3=document.getElementById('div3');
    div3.innerHTML="change contente  is valid";

}



function increment(){
    let div4=document.getElementById('div4');
        div4++;
}


function addform(){
    let div5=document.getElementById('div5');
    div5.innerHTML=`<form>
    <input type="text">
<button>click here</button>
</form>`
}

function display(){
    let div9=document.getElementById('div9');
    div9.style.display="none";
}

function changecolor(){
    let div8=document.getElementById('div8');
    div8.style.color="red";
}
