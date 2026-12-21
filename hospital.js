const patients = [];
let nextId = 1;

function addPatient(name, age, disease) {
  const patient = { id: nextId++, name, age, disease };
  patients.push(patient);
  return patient;
}

function findPatient(id) {
  return patients.find((p) => p.id === id);
}

function dischargePatient(id) {
  const index = patients.findIndex((p) => p.id === id);
  if (index === -1) {
    console.log("Patient not found");
    return;
  }
  const [removed] = patients.splice(index, 1);
  console.log(`${removed.name} discharged`);
}

addPatient("Ravi", 30, "Fever");
addPatient("Priya", 25, "Cold");

console.table(patients);
console.log(findPatient(1));
dischargePatient(1);
console.table(patients);console.log("Doctor: Dr. Kumar");
