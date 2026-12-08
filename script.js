function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", toggleTheme);


const backToTop = document.getElementById("backToTop");

       window.addEventListener("scroll", function () {
           if (window.scrollY > 200) {
               backToTop.style.display = "flex";
           } else {
               backToTop.style.display = "none";
           }
       });

       backToTop.addEventListener("click", function () {
           window.scrollTo({
               top: 0,
               behavior: "smooth"
               
           });
       });
    // 21.3
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function() {
    let currentSection = "";

    sections.forEach(function(section) {
        if (window.scrollY >= section.offsetTop - 100) {
            currentSection = section.id;
        }
    });

    // Check if we're near the bottom of the page
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        currentSection = "contact";
    }

    navLinks.forEach(function(link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

       console.log("Welcome to Jackie's Portfolio!");
       console.warn("Warning: beware of the wonderful content ahead!");
       console.time("Portfolio Load Time");
       console.timeEnd("Portfolio Load Time");

     function getCurrentYear() {
    return new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

const year = document.getElementById("year");
year.textContent = getCurrentYear();


const toggleContact = document.getElementById("toggleContact");
const contactSection = document.getElementById("contact");

toggleContact.addEventListener("click", function() {
    if (contactSection.style.display === "none") {
        contactSection.style.display = "block";
        toggleContact.textContent = "Hide Contact Section";
    } else {
        contactSection.style.display = "none";
        toggleContact.textContent = "Show Contact Section";
    }
});

function calculateExperience(startYear, startMonth) {
    const currentDate = new Date();

    const months = (currentDate.getFullYear() - startYear) * 12
        + (currentDate.getMonth() - startMonth);

    return months;
}

const expYears = document.getElementById("expYears");
expYears.textContent = calculateExperience(2026, 7);

const projectRows = document.querySelectorAll("table tbody tr");

console.log(projectRows.length);

const projectCount = document.getElementById("projectCount");
projectCount.textContent = "Total Projects: " + projectRows.length;

const statuses = ["Live", "Demo", "Open Source"];

statuses.forEach(function(status) {
    let count = 0;

    projectRows.forEach(function(row) {
        if (row.cells[3].textContent.trim() === status) {
            count++;
        }
    });

    console.log(status + ": " + count);
});

function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "") {
        alert("Please fill in all fields");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return false;
    }

    if (message.length < 10) {
        alert("Your message must be at least 10 characters long.");
        return false;
    }

    alert("Message sent!");
    return false;
}

const extraSkills = ["JavaScript", "Adobe Photoshop", "Adobe Premiere Pro", "Adobe After Effects"];

const skillsList = document.getElementById("skillsList");

extraSkills.forEach(function(skill) {
    const li = document.createElement("li");
    li.textContent = skill;
    skillsList.appendChild(li);
});

// filtering projects

function animateProject(project, show) {
    if (show) {
        project.style.display = "block";
        project.style.opacity = "0";

        requestAnimationFrame(function() {
            project.style.opacity = "1";
        });
    } else {
        project.style.opacity = "0";

        setTimeout(function() {
            project.style.display = "none";
        }, 300);
    }
}

// Filtering projects
function filterProjects(category) {
    const projects = document.querySelectorAll(".project-card");

    switch (category) {
        case "web":
            projects.forEach(function(project) {
                animateProject(project, project.dataset.category === "web");
            });
            break;

        case "app":
            projects.forEach(function(project) {
                animateProject(project, project.dataset.category === "app");
            });
            break;

        case "all":
        default:
            projects.forEach(function(project) {
                animateProject(project, true);
            });
            break;
            
    }
}

// 19.1 Random Featured Project , no repeats
const projects = [
    {
        title: "Favorite's Hub",
        image: "favoriteshub.png",
        description: "A website showcasing my favorite things.",
        category: "web"
    },
    {
        title: "Music Festival Registration Form",
        image: "musicfestregistration.png",
        description: "A form for registering for a music festival.",
        category: "web"
    },
    {
        title: "Portfolio Website",
        image: "portfoliowebsite.png",
        description: "A portfolio showcasing my web development projects.",
        category: "web"
    }
];
// practice activity 21
const projectsContainer = document.getElementById("projectsContainer");
let projectsToShow = 3;

function renderProjects() {
    projectsContainer.innerHTML = "";

   projects.slice(0, projectsToShow).forEach(function(project) {
        const card = document.createElement("div");
        card.classList.add("project-card");
        card.dataset.category = project.category;

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = "Screenshot of " + project.title;
        image.width = 400;
        image.height = 400;

        const title = document.createElement("figcaption");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        figure.appendChild(image);
        figure.appendChild(title);

        card.appendChild(figure);
        card.appendChild(description);

           projectsContainer.appendChild(card);
    });

    document.getElementById("loadMoreBtn").style.display =
        projectsToShow >= projects.length ? "none" : "block";
}

document.getElementById("loadMoreBtn").addEventListener("click", function() {
    projectsToShow += 3;
    renderProjects();
});

renderProjects();

let lastFeaturedIndex = -1;
function showRandomProject() {
    let index;

    do {
        index = Math.floor(Math.random() * projects.length);
    } while (index === lastFeaturedIndex);

    lastFeaturedIndex = index;

    console.log("Today's featured project: " + projects[index].title);
}

showRandomProject();

// Format User Input 19.2
const rawInput = " Alex Morgan ";
const trimmedInput = rawInput.trim();

console.log("After trim:", trimmedInput);
const lowerCaseInput = trimmedInput.toLowerCase();

console.log("After lowercase:", lowerCaseInput);
const noNumbers = lowerCaseInput.replace(/[0-9]/g, "");

console.log("After removing numbers:", noNumbers);
//  modding 19.2 
function capitalizeWords(text) {
    return text.replace(/\b\w/g, function(letter) {
        return letter.toUpperCase();
    });
}
console.log("Capitalized:", capitalizeWords(noNumbers));
// Display Last Updated Date , with modding 19.3
const updatedTime = new Date();
function updateRelativeTime() {
    const seconds = Math.floor((new Date() - updatedTime) / 1000);

    let relativeTime = "just now";

    if (seconds >= 60) {
        relativeTime = Math.floor(seconds / 60) + " minutes ago";
    }

    const lastUpdated = document.getElementById("lastUpdated");
    lastUpdated.textContent = "Updated " + relativeTime;
}
updateRelativeTime();
setInterval(updateRelativeTime, 1000);


// Delayed Welcome Alert 20.1
function welcomeMessage() {
    alert("Thanks for visiting my portfolio!");
}
setTimeout(welcomeMessage, 5000);
const tips = [
    "Check out my projects!",
    "Try the dark mode feature!",
    "Visit the contact section!"
];
let currentTip = 0;

function rotateTip() {
    currentTip++;

    if (currentTip >= tips.length) {
        currentTip = 0;
    }

    document.getElementById("visitTip").textContent =
        "Tip of the Visit: " + tips[currentTip];
}
setInterval(rotateTip, 10000);

// Smooth Scroll Navigation 20.2
const navLinks = document.querySelectorAll('nav a[href^="#"]');
navLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const target = document.querySelector(link.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});

// 21.2
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");
const progressBar = document.getElementById("progressBar");

messageInput.addEventListener("input", function() {
    const charLength = this.value.length;
    charCount.textContent = charLength;

    // Update progress bar
    const progress = (charLength / 500) * 100;
    progressBar.style.width = progress + "%";

    if (this.value.length > 450) {
        charCount.style.color = "red";
    } else {
        charCount.style.color = "black";
    }
});