let tasks = [];
    let editIndex = -1;

    function addTask() {
        let taskInput = document.getElementById("taskInput");
        let task = taskInput.value.trim();

        if(task === ""){
            alert("Enter a task");
            return;
        }

        if(editIndex === -1){
            tasks.push(task); // Create
        } else {
            tasks[editIndex] = task; // Update
            editIndex = -1;
        }

        taskInput.value = "";
        displayTasks();
    }

    function displayTasks() {   // Read
        let taskList = document.getElementById("taskList");
        taskList.innerHTML = "";

        tasks.forEach((task,index)=>{
            taskList.innerHTML += `
                <li>
                    <span>${task}</span>
                    <div>
                        <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
                    </div>
                </li>
            `;
        });
    }

    function editTask(index){   // Update
        document.getElementById("taskInput").value = tasks[index];
        editIndex = index;
    }

    function deleteTask(index){ // Delete
        tasks.splice(index,1);
        displayTasks();
    }