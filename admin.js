function addStudent() {

  const name = document.getElementById("name").value;

  const studentClass = document.getElementById("studentClass").value;

  const secretCode = document.getElementById("secretCode").value;

  db.collection("students").add({

    name: name,

    class: studentClass,

    secretCode: secretCode,

    paymentStatus: "unpaid",

    createdAt: new Date()

  })

  .then(() => {

    alert("Student Added Successfully ✔️");

    document.getElementById("name").value = "";

    document.getElementById("secretCode").value = "";

  })

  .catch(error => {

    alert(error.message);

  });

}