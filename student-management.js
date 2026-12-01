// ===== Étape 1 – Initialisation des données =====
const students = [
  { id: 1, name: "Fedi", age: 28, grade: 20, city: "Tunis" },
  { id: 2, name: "Sara", age: 22, grade: 8.75, city: "Sfax" },
  { id: 3, name: "Youssef", age: 21, grade: 11, city: "Nabeul" },
];
let nextId = 4;

// ===== Utilitaires =====
function printStudent(student) {
  console.log(
    `#${student.id} | ${student.name} | ${student.age} ans | Moyenne: ${student.grade} | ${student.city}`,
  );
}

function askNumber(message) {
  const value = prompt(message);
  if (value === null) return null;
  const number = Number(value.replace(",", "."));
  return value.trim() === "" || isNaN(number) ? NaN : number;
}

// ===== Étape 2 – Afficher tous les étudiants =====
function displayStudents() {
  if (students.length === 0) {
    console.log("Aucun étudiant.");
    return;
  }
  console.log("--- Liste des étudiants ---");
  for (const student of students) printStudent(student);
}

// ===== Étape 3 – Ajouter un étudiant =====
function addStudent() {
  const name = prompt("Nom :");
  if (name === null || name.trim() === "") return console.log("Nom invalide.");

  const age = askNumber("Âge :");
  if (age === null || isNaN(age) || age <= 0)
    return console.log("Âge invalide.");

  const grade = askNumber("Moyenne (0-20) :");
  if (grade === null || isNaN(grade) || grade < 0 || grade > 20)
    return console.log("Moyenne invalide.");

  const city = prompt("Ville :");
  if (city === null || city.trim() === "")
    return console.log("Ville invalide.");

  const student = {
    id: nextId++,
    name: name.trim(),
    age,
    grade,
    city: city.trim(),
  };
  students.push(student);
  console.log("Étudiant ajouté :");
  printStudent(student);
}

// ===== Étape 4 – Rechercher un étudiant par nom =====
function searchStudent() {
  const name = prompt("Nom à rechercher :");
  if (name === null) return;
  const found = students.filter(
    (student) => student.name.toLowerCase() === name.trim().toLowerCase(),
  );
  if (found.length === 0) console.log("Étudiant introuvable.");
  else found.forEach(printStudent);
}

// ===== Étape 5 – Moyenne générale de la classe =====
function calculateAverage() {
  if (students.length === 0) return 0;
  let sum = 0;
  for (const student of students) sum += student.grade;
  const average = sum / students.length;
  console.log(`Moyenne générale de la classe : ${average.toFixed(2)}`);
  return average;
}

// ===== Étape 6 – Étudiants admis (>= 10) =====
function displayAdmittedStudents() {
  const admitted = students.filter((student) => student.grade >= 10);
  console.log("--- Étudiants admis ---");
  if (admitted.length === 0) console.log("Aucun étudiant admis.");
  else admitted.forEach(printStudent);
}

// ===== Supprimer un étudiant =====
function deleteStudent(id) {
  const index = students.findIndex((student) => student.id === id);
  if (index === -1) return console.log("Id introuvable.");
  const [removed] = students.splice(index, 1);
  console.log(`Étudiant supprimé : ${removed.name}`);
}

// ===== Modifier une note =====
function updateGrade(id, newGrade) {
  const student = students.find((item) => item.id === id);
  if (!student) return console.log("Id introuvable.");
  if (isNaN(newGrade) || newGrade < 0 || newGrade > 20)
    return console.log("Note invalide.");
  student.grade = newGrade;
  console.log(`Note mise à jour pour ${student.name} : ${newGrade}`);
}

// ===== Meilleur étudiant =====
function findBestStudent() {
  if (students.length === 0) return console.log("Aucun étudiant.");
  let best = students[0];
  for (const student of students)
    if (student.grade > best.grade) best = student;
  console.log("Meilleure note :");
  printStudent(best);
}

// ===== Nombre d'admis / non admis =====
function countAdmitted() {
  const admitted = students.filter((student) => student.grade >= 10).length;
  console.log(
    `Admis : ${admitted} | Non admis : ${students.length - admitted}`,
  );
}

// ===== Menu avec switch =====
function menu() {
  let choice;
  do {
    choice = prompt(
      "=== MENU ===\n" +
        "1. Afficher tous les étudiants\n" +
        "2. Ajouter un étudiant\n" +
        "3. Rechercher un étudiant\n" +
        "4. Moyenne de la classe\n" +
        "5. Afficher les admis\n" +
        "6. Supprimer un étudiant\n" +
        "7. Modifier une note\n" +
        "8. Meilleur étudiant\n" +
        "9. Nombre d'admis / non admis\n" +
        "0. Quitter",
    );

    switch (choice) {
      case "1":
        displayStudents();
        break;
      case "2":
        addStudent();
        break;
      case "3":
        searchStudent();
        break;
      case "4":
        calculateAverage();
        break;
      case "5":
        displayAdmittedStudents();
        break;
      case "6": {
        const id = askNumber("Id de l'étudiant à supprimer :");
        if (id !== null) deleteStudent(id);
        break;
      }
      case "7": {
        const id = askNumber("Id de l'étudiant :");
        if (id === null) break;
        const grade = askNumber("Nouvelle note :");
        if (grade !== null) updateGrade(id, grade);
        break;
      }
      case "8":
        findBestStudent();
        break;
      case "9":
        countAdmitted();
        break;
      case "0":
      case null:
        console.log("Au revoir !");
        break;
      default:
        console.log("Choix invalide.");
    }
  } while (choice !== "0" && choice !== null);
}

menu();
