// Practical 6: timers, callback, Fetch API, JSON, Local Storage and Session Storage.
const offerMessage=document.getElementById("offerMessage");
const offerCounter=document.getElementById("offerCounter");
const status=document.getElementById("loadingStatus");
const packageList=document.getElementById("packageList");
const destination=document.getElementById("destinationSelect");
const offers=["Book your next trip today and explore something new.","Plan early to find better travel package options.","Discover India with comfortable travel packages."];

// setTimeout executes once after the given delay.
setTimeout(()=>{offerMessage.textContent=offers[0];},700);

// setInterval repeats a task. clearInterval stops the timer after cycling offers.
let offerIndex=0;
const timer=setInterval(()=>{
 offerIndex=(offerIndex+1)%offers.length;
 offerMessage.textContent=offers[offerIndex];
 offerCounter.textContent=`Offer ${offerIndex+1}`;
},4000);

// Callback: the callback function runs after the preparation step.
function runWithCallback(message,callback){
 status.textContent=message;
 setTimeout(()=>callback(),300);
}

// Restore Local Storage settings when the page is opened again.
const savedDestination=localStorage.getItem("wanderGoDestination");
const savedTheme=localStorage.getItem("wanderGoTheme");
if(savedDestination) destination.value=savedDestination;
if(savedTheme==="dark") document.body.classList.add("dark");

// Session Storage is used for this browser tab session.
const lastSession=sessionStorage.getItem("sessionDestination");
document.getElementById("sessionStatus").textContent=lastSession?`Last destination in this tab: ${lastSession}`:"No destination selected in this tab yet.";

document.getElementById("savePreference").addEventListener("click",()=>{
 const selected=destination.value;
 localStorage.setItem("wanderGoDestination",selected);
 sessionStorage.setItem("sessionDestination",selected);
 document.getElementById("preferenceStatus").textContent=`Saved preference: ${selected}. It remains after reload.`;
 document.getElementById("sessionStatus").textContent=`Current tab session destination: ${selected}`;
});

document.getElementById("themeButton").addEventListener("click",()=>{
 document.body.classList.toggle("dark");
 localStorage.setItem("wanderGoTheme",document.body.classList.contains("dark")?"dark":"light");
});

// Fetch API obtains the local JSON file, checks the response and converts it to JavaScript data.
async function loadPackages(){
 packageList.replaceChildren();
 status.textContent="Loading travel packages...";
 try{
  const response=await fetch("packages.json",{cache:"no-store"});
  if(!response.ok) throw new Error(`HTTP error: ${response.status}`);
  const data=await response.json();
  if(!Array.isArray(data)) throw new Error("JSON data format is invalid.");
  displayPackages(data);
  status.textContent=`Successfully loaded ${data.length} travel packages.`;
 }catch(err){
  status.textContent="Unable to load packages. Start Live Server and check packages.json.";
  const retry=document.createElement("button");
  retry.className="outline";retry.textContent="Try again";retry.addEventListener("click",loadPackages);
  packageList.appendChild(retry);
  console.error("Fetch error:",err);
 }
}

// Render JSON records safely with textContent.
function displayPackages(data){
 packageList.replaceChildren();
 data.forEach(item=>{
  const card=document.createElement("article");card.className="card";
  const art=document.createElement("div");art.className="art";art.textContent=item.symbol||"✈";
  const body=document.createElement("div");body.className="card-body";
  const title=document.createElement("h3");title.textContent=item.destination;
  const description=document.createElement("p");description.textContent=item.description;
  const meta=document.createElement("div");meta.className="meta";
  const days=document.createElement("span");days.textContent=`${item.days} days`;
  const price=document.createElement("b");price.textContent=`₹${Number(item.price).toLocaleString("en-IN")}`;
  meta.append(days,price);body.append(title,description,meta);card.append(art,body);packageList.appendChild(card);
 });
}

runWithCallback("Preparing your travel packages...",loadPackages);
document.getElementById("reloadButton").addEventListener("click",()=>runWithCallback("Refreshing packages...",loadPackages));
