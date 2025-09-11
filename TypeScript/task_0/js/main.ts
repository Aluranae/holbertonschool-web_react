// Création de l'interface
interface Student {
    firstname: string;
    lastname: string;
    age: number;
    location: string;
}

// Ajout des étudiants
const student1: Student = {
    firstname: 'Jacen',
    lastname: 'Solo',
    age: 20,
    location: 'Yavin-4',
}

const student2: Student = {
    firstname: 'Jaina',
    lastname: 'Solo',
    age: 20,
    location: 'Yavin-4',
}

// Instanciation du tableau
const studentList: Student[] = [student1, student2];

// Création de l'élément table
const table = document.createElement('table');

// Création d'une ligne d'en-tête
const headerRow = document.createElement('tr');
const thFirstName = document.createElement('th');
const thLocation = document.createElement('th');

// Ajout des en-têtes à la ligne
headerRow.appendChild(thFirstName);
headerRow.appendChild(thLocation);

// Ajout de la ligne d'en-tête à la table
table.appendChild(headerRow);

// Ajout des lignes pour chaque étudiant
studentList.forEach((student) => {
    const row = document.createElement('tr');
    const firstNameCell = document.createElement('td');
    firstNameCell.textContent = student.firstname;

    const locationCell = document.createElement('td');
    locationCell.textContent = student.location;

    row.appendChild(firstNameCell);
    row.appendChild(locationCell);
    table.appendChild(row);
});

// Ajout de la table au body du fichier HTML
document.body.appendChild(table);
