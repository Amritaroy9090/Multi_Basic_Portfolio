document.addEventListener("DOMContentLoaded", function () {
    const nav = document.querySelector("nav ul");
    const toggleButton = document.createElement("button");
    toggleButton.innerText = "☰";
    toggleButton.classList.add("nav-toggle");
    document.querySelector("nav").prepend(toggleButton);

    toggleButton.addEventListener("click", function () {
        nav.classList.toggle("show");
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            nav.classList.remove("show");
        }
    });

    // Add projects dynamically
    const projectsContainer = document.querySelector("#projects");
    
    const projects = [
        {
            title: "To-Do List App",
            description: "A simple to-do list application to manage tasks.",
            content: `<input type='text' id='taskInput' placeholder='Add a task'>
                      <button onclick='addTask()'>Add</button>
                      <ul id='taskList'></ul>`
        },
        {
            title: "Calculator App",
            description: "A basic calculator with arithmetic operations.",
            content: `<input type='text' id='calcInput' readonly>
                      <div class='buttons'>
                          <button onclick='calculate("7")'>7</button>
                          <button onclick='calculate("8")'>8</button>
                          <button onclick='calculate("9")'>9</button>
                          <button onclick='calculate("/")'>/</button>
                          <button onclick='calculate("4")'>4</button>
                          <button onclick='calculate("5")'>5</button>
                          <button onclick='calculate("6")'>6</button>
                          <button onclick='calculate("*")'>*</button>
                          <button onclick='calculate("1")'>1</button>
                          <button onclick='calculate("2")'>2</button>
                          <button onclick='calculate("3")'>3</button>
                          <button onclick='calculate("-")'>-</button>
                          <button onclick='calculate("0")'>0</button>
                          <button onclick='clearCalc()'>C</button>
                          <button onclick='calculate("+")'>+</button>
                          <button onclick='evaluateCalc()'>=</button>
                      </div>`
        }
    ];

    projects.forEach(project => {
        const projectDiv = document.createElement("div");
        projectDiv.classList.add("project");
        projectDiv.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>${project.content}`;
        projectsContainer.appendChild(projectDiv);
    });

    // To-Do List Functionality
    window.addTask = function() {
        const taskInput = document.getElementById('taskInput');
        const taskList = document.getElementById('taskList');
        if (taskInput.value.trim() !== '') {
            const li = document.createElement('li');
            li.textContent = taskInput.value;
            taskList.appendChild(li);
            taskInput.value = '';
        }
    };

    // Calculator Functionality
    window.calculate = function(value) {
        document.getElementById('calcInput').value += value;
    };
    
    window.clearCalc = function() {
        document.getElementById('calcInput').value = '';
    };
    
    window.evaluateCalc = function() {
        try {
            document.getElementById('calcInput').value = eval(document.getElementById('calcInput').value);
        } catch {
            document.getElementById('calcInput').value = 'Error';
        }
    };
});
