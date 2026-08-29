const readline = require("readline");
const people = require("./data");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

async function addPeople() {
    for (let i = 0; i < 10; i++) {
        console.log(`\nPerson ${i + 1}`);

        const id = await ask("Enter ID: ");
        const firstName = await ask("Enter First Name: ");
        const lastName = await ask("Enter Last Name: ");
        const age = await ask("Enter Age: ");
        const city = await ask("Enter City: ");

        people.push({
            id,
            firstName,
            lastName,
            age,
            city
        });
    }
}

async function menu() {
    while (true) {
        console.log(`
1. View all people
2. View a specific person
3. Delete all people
4. Delete a specific person
5. View full name and city
6. Exit
`);

        const choice = await ask("Choose an option: ");

        if (choice === "1") {
            console.log(people);
        }

        else if (choice === "2") {
            const id = await ask("Enter person ID: ");

            const person = people.find((person) => person.id === id);

            console.log(person || "Person not found");
        }

        else if (choice === "3") {
            people.length = 0;
            console.log("All people deleted");
        }

        else if (choice === "4") {
            const id = await ask("Enter person ID: ");

            const index = people.findIndex((person) => person.id === id);

            if (index !== -1) {
                people.splice(index, 1);
                console.log("Person deleted");
            } else {
                console.log("Person not found");
            }
        }

        else if (choice === "5") {
            people.forEach((person) => {
                console.log(`${person.firstName} ${person.lastName} - ${person.city}`);
            });
        }

        else if (choice === "6") {
            rl.close();
            break;
        }

        else {
            console.log("Invalid choice");
        }
    }
}

async function start() {
    await addPeople();
    await menu();
}

start();