// THEME
const toggle=document.getElementById("themeToggle");
toggle.onclick=()=>{
  document.body.classList.toggle("light");
};

// COUNTER
const counters=document.querySelectorAll(".counter");
window.addEventListener("scroll",()=>{
  counters.forEach(counter=>{
    if(counter.getBoundingClientRect().top<window.innerHeight){
      let target=+counter.dataset.target;
      let count=0;
      let step=target/100;
      let interval=setInterval(()=>{
        count+=step;
        if(count>=target){
          counter.textContent=target+"+";
          clearInterval(interval);
        } else{
          counter.textContent=Math.floor(count);
        }
      },20);
    }
  });
});

// INTERACTIVE ARCHITECTURE
const nodes=document.querySelectorAll(".node");
const infoBox=document.querySelector(".info-box");

nodes.forEach(node=>{
  node.onclick=()=>{
    infoBox.textContent=node.dataset.info;
  };
});