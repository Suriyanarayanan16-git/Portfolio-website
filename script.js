const roles = [
    "Full Stack Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const roleElement = document.querySelector(".content h3");

function typeEffect() {

    if (!roleElement) return;

    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        roleElement.textContent = currentRole.substring(0, charIndex++);
    } else {
        roleElement.textContent = currentRole.substring(0, charIndex--);
    }

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentRole.length + 1) {
        isDeleting = true;
        speed = 1500;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));

        section.scrollIntoView({
            behavior:"smooth"
        });

    });

});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){
            link.classList.add("active");
        }

    });

});

const resumeButton = document.querySelector(".content button");

if(resumeButton){

resumeButton.addEventListener("click",()=>{

    window.open("resume/resume.pdf","_blank");

});

}

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();

    const email = form.querySelector("input[type='email']").value.trim();

    const message = form.querySelector("textarea").value.trim();

    if(name==="" || email==="" || message===""){

        alert("Please fill all fields.");

        return;

    }

    alert("Message sent successfully!");

    form.reset();

});

}

const revealElements = document.querySelectorAll("section");

function revealOnScroll(){

    revealElements.forEach(element=>{

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        if(revealTop < windowHeight-100){

            element.style.opacity="1";
            element.style.transform="translateY(0px)";

        }

    });

}

revealElements.forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(50px)";
    section.style.transition="all 0.8s ease";

});

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();

const topButton = document.createElement("button");

topButton.innerHTML = "⬆";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "30px";
topButton.style.right = "30px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "skyblue";
topButton.style.color = "white";
topButton.style.fontSize = "20px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
topButton.style.zIndex = "1000";

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){
        topButton.style.display="block";
    }else{
        topButton.style.display="none";
    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

async function loadProjects(){

    const container = document.getElementById("project-container");

    if(!container) return;

    try{

        const response = await fetch("http://localhost:5000/api/projects");

        const projects = await response.json();

        container.innerHTML="";

        projects.forEach(project=>{

            container.innerHTML += `

            <div class="project-card">

                <img src="${project.image}" alt="${project.title}">

                <div class="project-content">

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <p><strong>Technology:</strong> ${project.technology}</p>

                    <a href="${project.github}" target="_blank">GitHub</a>

                </div>

            </div>

            `;

        });

    }

    catch(error){

        container.innerHTML="<h3>Projects will appear here after backend setup.</h3>";

        console.log(error);

    }

}

loadProjects();