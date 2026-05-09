// ======================================
// 📝 Task Manager CRUD Application
// ======================================

const fs = require("fs");
const readline = require("readline");

const FILE_NAME = "tasks.json";

// ==========================
// Task Class
// ==========================
class Task {
    constructor(id, title, status = "Pending") {
        this.id = id;
        this.title = title;
        this.status = status;
    }
}

// ==========================
// Load Tasks from File
// ==========================
let tasks = [];

if (fs.existsSync(FILE_NAME)) {
    const data = fs.readFileSync(FILE_NAME);

    tasks = JSON.parse(data);
}

// ==========================
// Save Tasks to File
// ==========================
function saveTasks() {
    fs.writeFileSync(
        FILE_NAME,
        JSON.stringify(tasks, null, 2)
    );
}

// ==========================
// Readline Setup
// ==========================
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ==========================
// Create Task
// ==========================
function createTask() {

    rl.question("Enter Task ID: ", (id) => {

        rl.question("Enter Task Title: ", (title) => {

            const task = new Task(
                parseInt(id),
                title
            );

            tasks.push(task);

            saveTasks();

            console.log("✅ Task Added Successfully!");

            mainMenu();
        });
    });
}

// ==========================
// View Tasks
// ==========================
function viewTasks() {

    if (tasks.length === 0) {

        console.log("📭 No tasks available.");

    } else {

        console.log("\n📋 Task List:");

        tasks.forEach(task => {

            console.log(
                `ID: ${task.id} | Task: ${task.title} | Status: ${task.status}`
            );
        });
    }

    mainMenu();
}

// ==========================
// Update Task
// ==========================
function updateTask() {

    rl.question("Enter Task ID to Update: ", (id) => {

        const task = tasks.find(
            t => t.id === parseInt(id)
        );

        if (!task) {

            console.log("❌ Task not found!");

            return mainMenu();
        }

        console.log("\n1. Update Title");
        console.log("2. Update Status");

        rl.question("Enter your choice: ", (choice) => {

            if (choice === "1") {

                rl.question(
                    "Enter New Title: ",
                    (newTitle) => {

                        task.title = newTitle;

                        saveTasks();

                        console.log("✅ Task Updated!");

                        mainMenu();
                    }
                );

            } else if (choice === "2") {

                rl.question(
                    "Enter New Status: ",
                    (newStatus) => {

                        task.status = newStatus;

                        saveTasks();

                        console.log("✅ Status Updated!");

                        mainMenu();
                    }
                );

            } else {

                console.log("❌ Invalid choice!");

                mainMenu();
            }
        });
    });
}

// ==========================
// Delete Task
// ==========================
function deleteTask() {

    rl.question("Enter Task ID to Delete: ", (id) => {

        const index = tasks.findIndex(
            task => task.id === parseInt(id)
        );

        if (index === -1) {

            console.log("❌ Task not found!");

        } else {

            tasks.splice(index, 1);

            saveTasks();

            console.log("🗑️ Task Deleted Successfully!");
        }

        mainMenu();
    });
}

// ==========================
// Main Menu
// ==========================
function mainMenu() {

    console.log("\n===================================");
    console.log("📝 TASK MANAGER CRUD APPLICATION");
    console.log("===================================");

    console.log("1. Create Task");
    console.log("2. View Tasks");
    console.log("3. Update Task");
    console.log("4. Delete Task");
    console.log("5. Exit");

    rl.question("Enter your choice: ", (choice) => {

        switch (choice) {

            case "1":
                createTask();
                break;

            case "2":
                viewTasks();
                break;

            case "3":
                updateTask();
                break;

            case "4":
                deleteTask();
                break;

            case "5":
                console.log("👋 Exiting Application...");
                rl.close();
                break;

            default:
                console.log("❌ Invalid choice!");
                mainMenu();
        }
    });
}

// Start Application
mainMenu();