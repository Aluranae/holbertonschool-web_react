// Création de l'interface Student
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


// Création de l'interface Teacher
interface Teacher {
    readonly firstname: string;
    readonly lastname: string;
    fullTimeEmployee: boolean;
    yearsOfExperience?: number;
    location: string;
    [propName: string]: any;
}


// Création de l'interface Directors
interface Directors extends Teacher {
    numberOfReports: number;
}


// Création de l'interface printTeacherFunction
interface printTeacherFunction {
    (firstName: string, lastName: string): string;
}

// Définition de la fonction printTeacher
const printTeacher: printTeacherFunction = (firstName, lastName) => {
    return `${firstName.charAt(0)}. ${lastName}`;
}


// Création de l'interface StudentConstructor
interface StudentConstructor {
    new (firstName: string, lastName: string): iStudent;
}


// Création de l'interface StudentClass
interface iStudent {
    workOnHomework(): string;
    displayName(): string;
}


// Création de la classe StudentClass
class StudentClass implements iStudent {
    constructor(private firstName: string, private lastName: string) {}

    workOnHomework(): string {
        return 'Currently working';
    }

    displayName(): string {
        return this.firstName;
    }
}
