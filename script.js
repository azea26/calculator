const inputsDiv = document.getElementById("inputs");
const menu = document.getElementById("menu");

menu.addEventListener("change", loadInputs);

function loadInputs() {
  let v = menu.value;
  inputsDiv.innerHTML = "";

  const two = `
    <input id="a" type="number" placeholder="Enter A">
    <input id="b" type="number" placeholder="Enter B">
  `;

  if (["basic","larger"].includes(v)) inputsDiv.innerHTML = two;
  if (v === "temp") inputsDiv.innerHTML = `<input id="c" type="number" placeholder="Celsius">`;
  if (v === "pythagorean") inputsDiv.innerHTML = two;
  if (v === "triangle") inputsDiv.innerHTML = `<input id="base"><input id="height">`;
  if (v === "gt10") inputsDiv.innerHTML = two;
  if (v === "areaExt") inputsDiv.innerHTML = `<input id="r" placeholder="Radius">`;
  if (v === "harmonic") inputsDiv.innerHTML = `<input id="n" placeholder="N">`;
  if (v === "powers") inputsDiv.innerHTML = `<input id="x" placeholder="Number">`;
  if (v === "sumSquares") inputsDiv.innerHTML = `<input id="n" placeholder="N">`;
  if (v === "factorial") inputsDiv.innerHTML = `<input id="n">`;
  if (v === "equation") inputsDiv.innerHTML = `<input id="x"><input id="y">`;
  if (v === "exp") inputsDiv.innerHTML = `<input id="x">`;
  if (v === "circleSquare") inputsDiv.innerHTML = `<input id="side">`;
  if (v === "circle") inputsDiv.innerHTML = `<input id="r">`;
  if (v === "array") inputsDiv.innerHTML = `<input id="arr" placeholder="e.g 1,2,3">`;
}

function calculate() {
  let v = menu.value;
  let r = "";

  const a = Number(document.getElementById("a")?.value);
  const b = Number(document.getElementById("b")?.value);

  if (v === "basic") r = `Sum:${a+b} Diff:${a-b} Prod:${a*b}`;
  if (v === "temp") {
    let c = Number(document.getElementById("c").value);
    r = (c*9/5)+32;
  }
  if (v === "pythagorean") r = Math.sqrt(a*a+b*b);
  if (v === "triangle") {
    let base = document.getElementById("base").value;
    let height = document.getElementById("height").value;
    r = 0.5 * base * height;
  }
  if (v === "gt10") r = `${a>10 && b>10}`;
  if (v === "larger") r = a>b ? a : b;
  if (v === "areaExt") {
    let r1 = document.getElementById("r").value;
    r = Math.PI*r1*r1;
  }
  if (v === "sum100") r = 5050;
  if (v === "harmonic") {
    let n = document.getElementById("n").value;
    let sum=0; for(let i=1;i<=n;i++) sum+=1/i;
    r = sum.toFixed(4);
  }
  if (v === "powers") {
    let x = document.getElementById("x").value;
    r = `Square:${x*x} Root:${Math.sqrt(x)} 4th:${x**4}`;
  }
  if (v === "sumSquares") {
    let n = document.getElementById("n").value;
    let s=0; for(let i=1;i<=n;i++) s+=i*i;
    r = s;
  }
  if (v === "factorial") {
    let n = document.getElementById("n").value;
    let f=1; for(let i=1;i<=n;i++) f*=i;
    r = f;
  }
  if (v === "perfect") {
    let nums=[6,28,496];
    r = nums.join(", ");
  }
  if (v === "equation") {
    let x = document.getElementById("x").value;
    let y = document.getElementById("y").value;
    let z = (4*x+3*y-5)/9;
    r = `z = ${z}`;
  }
  if (v === "exp") {
    let x = document.getElementById("x").value;
    r = Math.exp(x);
  }
  if (v === "circleSquare") {
    let s = document.getElementById("side").value;
    let r1 = s/2;
    r = Math.PI*r1*r1;
  }
  if (v === "circle") {
    let r1 = document.getElementById("r").value;
    r = `Area:${Math.PI*r1*r1} Circ:${2*Math.PI*r1}`;
  }
  if (v === "array") {
    let arr = document.getElementById("arr").value.split(",").map(Number);
    let min = Math.min(...arr);
    let max = Math.max(...arr);
    let avg = arr.reduce((a,b)=>a+b)/arr.length;
    r = `Min:${min} Max:${max} Avg:${avg}`;
  }

  document.getElementById("result").innerText = r;
}