// FINAL EVALUATION – STUDENT GRADE SYSTEM

const { createElement } = require("react");

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn
let grades = [ 10, 8, 9, 6, 7]
let teachers = [ "Kevin", "Arnaldo", "Victor" ]
let subjects = ["Informatica", "PLM", "Ingles",]

let gradeInput = document.getElementById("gradeInput");
let showGradesBtn = document.getElementById("showGradeBtn");
let averageBtn = document.getElementById("averageBtn");
let searchGradeBtn = document.getElementById("searchGradeBtn");
let teachersBtn= document.getElementById("teachersBtn");
let bestGradesBtn = document.getElementById("bestGradesBtn");


//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output
    gradeInput.textContent = " ";
showGradesBtn.onclick = function () {
for (let i = 0; i < grades.length; i++) {
    let div0= document.createElement ("div");
  let div00= document.createElement ("div");
   let div000= document.createElement ("div");
    let div0000= document.createElement ("div");
     let div00000= document.createElement ("div");
 let div000000= document.createElement ("div");

}
}
input.textContent = "tu resultado es " + i;


//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

  gradeInput.textContent = " ";
showGradesBtn.onclick= function() {
    let total = 0;
for (let i= 0; i < grades.length; i++) {
    total+=grades[i]
}
}
input.textContent= "tu promedio es " + total
//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"

gradeInput.textContent = " ";

let found = false;
let input = document.getElementById ("number");
searchGradeBtn.onclick = function () {
    for (let i = 0; i < grades.length; i++) {
        if (grades = input) {
            
        }
        
    }
    
}


//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"



gradeInput.textContent =" ";
teachersBtn.onclick = function () {
    for (let index = 0; index < teachers.length; index++) {
        let div1 = createElement ("div");
        let div2 = createElement ("div");
        let div3 = createElement ("div");
        div1 = "Kevin";
        div2= "Arnaldo";
        div3 = "Victor";

        div1+=[1]
        div2+=[2]
        div3+=[3]


        input.textContent = "tu docente y materia es" + div1
         input.textContent = "tu docente y materia es" + div2
          input.textContent = "tu docente y materia es" + div3
    }
    
}

//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta
gradeInput.textContent =" ";
let highest= grades[0]
 bestGradesBtn.onclick = function () {
    for (let i= 0; i < grades.length; i++) {
        if (grades>highest) {
    
        }
        
        
    }
 }