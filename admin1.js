 db.collection("students")

.get()

.then(snapshot => {

  document.getElementById(

    "totalStudents"

  ).innerText = snapshot.size;

});
 db.collection("students")

.get()

.then(snapshot => {

  let paid = 0;

  let unpaid = 0;

  snapshot.forEach(doc => {

    const student = doc.data();

    if(student.paymentStatus === "paid"){

      paid++;

    } else {

      unpaid++;

    }

  });

  document.getElementById(

    "paidCount"

  ).innerText = paid;

  document.getElementById(

    "unpaidCount"

  ).innerText = unpaid;

});
db.collection("attendance")

.get()

.then(snapshot => {

  document.getElementById(

    "unpaidCount"

  ).innerText = snapshot.size;

});
function searchStudent(){

  const name =

    document.getElementById(

      "searchInput"

    ).value.trim();

    if (!name){
  document.getElementById("searchResult").innerHTML = "<p style='color:red;'>Enter student name to search</p>";
        return;

    }


  db.collection("students")


  .where("name","==",name)

  .get()

  .then(snapshot => {
    if (snapshot.empty){
        document.getElementById("searchResult").innerHTML = "<p>NO student.</p>";
        return;
    }
    let html = "";

    snapshot.forEach(doc => {

      const student = doc.data();

      html += `

        <div class="card">

          <h3>${student.name}</h3>

          <p>Class: ${student.class}</p>

          <p>Payment: ${student.paymentStatus}</p>

        </div>

      `;

    });

    document.getElementById(

      "searchResult"

    ).innerHTML = html;

  });

}