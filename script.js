// Theme toggle
const toggle = document.getElementById("themeToggle");
toggle.onclick = () => {
    document.body.classList.toggle("light");
};

// Hamburger menu toggle
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("show");
}

// Counter animation












// COUNTER
const counters=document.querySelectorAll(".counter");

window.addEventListener("scroll",()=>{
  counters.forEach(counter=>{
    const rect=counter.getBoundingClientRect();
    if(rect.top<window.innerHeight){
      let target=+counter.dataset.target;
      let count=0;
      let step=target/100;
      let interval=setInterval(()=>{
        count+=step;
        if(count>=target){
          counter.textContent=target+"+";
          clearInterval(interval);
        } else {
          counter.textContent=Math.floor(count);
        }
      },20);
    }
  });
});