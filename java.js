// On page load, change this div’s background color.
let div1 = document.getElementById('div1');
function onloadd() {
    div1.style.backgroundColor = "green";
}
console.log(div1);

//On click, change this div’s background color
let div2 = document.getElementById('div2');
function onclik1() {
    div2.style.backgroundColor = "red";
}
console.log(div2);

// On click, change all divs’ background colors.(parente)(div11 html)
function onclikALL() {
    let all = document.getElementById('parente');
    all.style.backgroundColor = "green";
}


//On click, change this div’s text content.
function changecontente() {
    let div3 = document.getElementById('div3');
    div3.innerHTML = "change contente  is valid";

}


//On click, increment a counter displayed inside this div.
function increment() {
    let div4 = document.getElementById('div4');
    let value = Number(div4.textContent);
    div4.innerHTML = ++value;
}

//Add an input inside; display its value live below it. (on change)
function addinput() {
    const div5 = document.getElementById('div5');
    let input = document.createElement('input');
    let pp = document.createElement('p');
    div5.appendChild(input);
    div5.appendChild(pp);
    div5.style.display='block';
    div5.addEventListener('change',function (){
     pp.innerHTML=input.value;
});
}

addinput();

//Add a form; on submit, validate that input isn’t empty.(div6 html)
function addform() {
    let div6 = document.getElementById('div6');
    div6.innerHTML += `<form id="formm">
    <input id="input1" type="text">
<button id="btnsbmt">click here</button>
</form>`
    const input1 = document.getElementById('input1');
    // input1.addattribute('disabled');
    const onsbmit = document.getElementById('btnsbmt');
    const formm=document.getElementById('formm');
    formm.addEventListener('submit', function(e){
 if(input1.value===""){
    e.preventDefault();
    alert("!!!!!!");
 }
    });
}
addform();

//On double-click, hide this div.(displa none)(div9 html)
function display() {
    let div9 = document.getElementById('div9');
    div9.style.display = "none";
}

//On mouseout, reset this div’s color.(onmouse)(div8 html)
    let div8 = document.getElementById('div8');

function changecolor() {
    div8.style.color = "red";
    
}
// On mouseout, reset this div’s color.(onmouse)
function changecolorr() {
     div8.style.color = "black";
    
}



// On hover, increase this div’s size smoothly.(div7)
function changesize() {
    let div7 = document.getElementById('div7');
    div7.style.fontSize = "30px";
}


// add a button inside cliking toggles...(12)
const div12 = document.getElementById('div12');
const addbtn2 = document.createElement('button');
function addbotton() {
    div12.appendChild(addbtn2).innerHTML = "click";
    addbtn2.classList.toggle('active');
}
addbtn2.addEventListener('click', addbotton);
addbotton();


// add a paragraph et onclick change size(13)
const div13 = document.getElementById('div13');
const paragraph = document.createElement('p');
div13.appendChild(paragraph).innerHTML = "this is paragraph i wiil change size onclick";
function sizeparagraph() {
    paragraph.style.fontSize = "30px";
}
div13.addEventListener('click', sizeparagraph)


//16 onclick elert "hello world" (14)
const div14 = document.getElementById('div14');
function alertt() {
    alert("hello world");
}
div14.addEventListener('click', alertt)

// 17 on clock , log this div id to the "console"(15)
const div15 = document.getElementById('div15');
function consollogID() {
    console.log(div15.id);
}
div15.addEventListener('click', consollogID);

// 18 add two input inside , on change , showtheiir sum(16)

const div16 = document.getElementById('div16');
const input1 = document.createElement('input');
const input2 = document.createElement('input');
input1.setAttribute('type', 'text');
input2.setAttribute('type', 'text');
const p = document.createElement('p');
div16.appendChild(input1);
div16.appendChild(input2);
div16.appendChild(p);
input1.style.display = "block";
input1.addEventListener('change', twoInputs);
input2.addEventListener('change', twoInputs);

function twoInputs() {
    const somme = input1.value + input2.value;
    p.textContent = `la somme: ${somme}`;
}

// 19 add a select menu ; show selected value below it(17)
const div17 = document.getElementById('div17');
const select1 = document.createElement('select');
const choix1 = document.createElement('option');
const choix2 = document.createElement('option');
const choix3 = document.createElement('option');
const choix4 = document.createElement('option');
console.log('hello1');

choix1.value = 'choix1';
choix2.value = 'choix2';
choix3.value = 'choix3';
choix4.value = 'choix4';
console.log('hello2');

choix1.innerHTML = 'marrakech';
choix2.innerHTML = 'casa';
choix3.innerHTML = 'rabat';
choix4.innerHTML = 'youssoufia';
console.log('hello3');

select1.appendChild(choix1);
select1.appendChild(choix2);
select1.appendChild(choix3);
select1.appendChild(choix4);
console.log('hello4');

const p2 = document.createElement('p');
div17.appendChild(select1);
div17.appendChild(p2);
console.log('hello5');

select1.addEventListener('change', function () {
    p2.textContent = `vous avais saisir: ${select1.value}`;
});



// 20 add a checkbox when checked change div border color(18)
const div18 = document.getElementById('div18');
const checkbox = document.createElement('input');
checkbox.type = 'checkbox';
div18.appendChild(checkbox);
div18.style.border = "solid 2px white";
checkbox.addEventListener('change', function () {
    if (checkbox.checked) {
        div18.style.borderColor = "red";
    } else {
        div18.style.borderColor = "white";
    }
})

// 21 add a list(ul);on button click add a new item(19)
const div19 = document.getElementById('div19');
const ul = document.createElement('ul');
const li1 = document.createElement('li');
const li2 = document.createElement('li');
const li3 = document.createElement('li');
li1.innerHTML = "lundi";
li2.innerHTML = "mardi";
li3.innerHTML = "mercredi";
div19.appendChild(ul)
ul.appendChild(li1);
ul.appendChild(li2);
ul.appendChild(li3);
const btn3 = document.createElement('button');
btn3.innerHTML = "add new item"
div19.append(btn3);
const li4 = document.createElement('li');
btn3.addEventListener('click', function () {
    ul.append(li4);
    li4.innerHTML = "jeudi"
})

// 22 display window width/height on resize (BOM)
window.addEventListener('resize',function(){
    console.log(`width: ${window.innerWidth}`);
    console.log(`height: ${window.innerHeight}`);
}) 



// 23 on scroll , show "scrolling"... text inside this div(20)
const div20 = document.getElementById('div20');
const p3 = document.createElement('p');
div20.append(p3);
window.addEventListener('scroll', function () {
    p3.innerHTML = "Scrolling...";
})


// 26 on click , generate and dispay a random number(nombre aleatoir)(21)
const div21 = document.getElementById('div21');
div21.addEventListener('click',function(){
    const randomm=Math.random();
    div21.textContent=`${Math.ceil(randomm*100)}`;
})



// 27 on click ,toggle visibility of another div(div 22et 23 html)(22)
const div22 = document.getElementById('div22');
const div23 = document.getElementById('div23');
div22.addEventListener('click', function () {
    div23.style.display = "none";
});

// 29 add input type"color"; on change apply ,it as backgound (div24 html)
const div24 = document.getElementById('div24');
const input3 = document.createElement('input');
input3.type = "color";
div24.append(input3);
input3.addEventListener('input', function () {
    div24.style.backgroundColor = input3.value;
})

// 30 on click ; stoké this div color in localstorage(25)
const div25 = document.getElementById('div25');
div25.style.backgroundColor = 'yellow';
div25.innerHTML+=`click pour l'ajout a localstorage `       
div25.addEventListener("click", function () {
    localStorage.setItem('color', div25.style.backgroundColor);
})


// 31 on page load , restor color from localstorage (div26 html)
const div26 = document.getElementById('div26');
addEventListener('load', function () {
    const color = localStorage.getItem('color');
    div26.style.backgroundColor = color;
});

// 32 create an object {name age },an ddisplay its proprties(div27)
const person = {
    name: "el houcine",
    age: 21
};
console.log("name:", person.name);
console.log("age:", person.age);

//33create an array and display it as a table (div28)


const tablee=["nom","age","note","elhoucine",21,20]

const div28=document.getElementById('div27');
const table=document.createElement('table');

const th1=document.createElement('th');
const tr1=document.createElement('tr');
th1.textContent=tablee[0];
tr1.appendChild(th1);

const th2=document.createElement('th');
th2.textContent=tablee[1];
tr1.appendChild(th2);

const th3=document.createElement('th');
th3.textContent=tablee[2];
tr1.appendChild(th3);
table.appendChild(tr1)

const td1=document.createElement('td');
const tr2=document.createElement('tr');
td1.textContent=tablee[3];
tr2.appendChild(td1);

const td2=document.createElement('td');
td2.textContent=tablee[4];
tr2.appendChild(td2);

const td3=document.createElement('td');
td3.textContent=tablee[5];
tr2.appendChild(td3);
table.appendChild(tr2)

div28.appendChild(table);
table.style=`border:solid 2px red;`

// 34 on click sort the array and redisplay
const arry=[20,24,67,2,89,21,0,3,9];
arry.sort((a, b)=> b - a);
console.log(arry);
console.log(arry.reverse());
console.log([1,2,5,0].sort((a,b)=>b - a));

// 36 on button click , create a new DOM elemnt and appen it(28)
const div29=document.getElementById('div28');
div29.addEventListener('click',function(){
const divv=document.createElement('div');
div29.appendChild(divv);
divv.innerHTML="apres click on div28 i'm here";
})

// 37 on button click remove the next element (next div)(29 remove 30)
const div30=document.getElementById('div29');
div30.addEventListener('click',function(){
const lastDiv=div1.nextElementSibling;
if(lastDiv){
    lastDiv.remove();
    console.log("naxtdiv is supprimer");
    console.log(lastDiv);
    
}else{
    console.log("naxt div not define");
}
})

// 38 on kypress display which key was pressed
document.addEventListener('click',function(e){
   console.log(e.target.textContent);
});

// 39 on click oppen a promt and display the entered value  
const div31=document.getElementById('div31');
div31.addEventListener('click',function(){
    const newpromt=prompt('saisir votre choix');
    div31.textContent=newpromt;
})


//41  TODO List (input + button + ul>li*) 
const inpitt=document.createElement('input');
const buttoon=document.createElement('button');
const ull=document.createElement('ul');
const lii=document.createElement('li');
const lii2=document.createElement('li');
document.body.appendChild(inpitt);
document.body.appendChild(ull);
document.body.appendChild(buttoon);
buttoon.append('click')
ull.append(lii);
ull.append(lii2);
 lii.append('casa');
   lii2.append('marrakech');
    lii.addEventListener('click',function(){
    lii.style.color="blue";
});
 lii.addEventListener('dblclick',function(){
    lii.style.color="";
});

 lii2.addEventListener('click',function(){
    lii2.style.color="blue";
})
lii2.addEventListener('dblclick',function(){
    lii2.style.color="";
})

buttoon.addEventListener('click',function(){
  const lii3=document.createElement('li');
ull.append(lii3);
  lii3.append(inpitt.value);
  inpitt.value="";
    lii3.addEventListener('click',function(){
    lii3.style.color="blue";
});
    lii3.addEventListener('dblclick',function(){
    lii3.style.color="";
});
}
)

// 42 List & Search (input + ul>li);on input, do a search in li

const ul3=document.createElement('ul');
const li20=document.createElement('li');
const li21=document.createElement('li');
const li22=document.createElement('li');
const li23=document.createElement('li');
const li24=document.createElement('li');
document.body.append(ul3)
li20.append('my self');
li21.append('hafid');
li22.append('simo');
li23.append('hamza');
ul3.append(li20);
ul3.append(li21);
ul3.append(li22);
ul3.append(li23);



