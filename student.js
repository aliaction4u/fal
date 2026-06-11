db.collection("results")
  .where("studentId", "==", currentStudentId)
  .get()
  .then((snapshot) => {
    let labels = [];
    let data = [];

    snapshot.forEach((doc) => {
      labels.push(doc.data().subject);
      data.push(doc.data().marks);
    });

    const ctx = document.getElementById("chart");
    if (ctx) {
      new Chart(ctx, {
        type: "line",
        data: {
          labels: labels,
          datasets: [{
            label: "Progress",
            data: data
          }]
        }
      });
    }
  })
  .catch((error) => {
    console.error("Error loading chart data: ", error);
  });

// 2. Fetch and Update Student Payment Status
db.collection("students")
  .doc(currentStudentId)
  .get()
  .then((doc) => {
    if (doc.exists) {
      const paymentElement = document.getElementById("paymentStatus");
      if (paymentElement) {
        paymentElement.innerText = doc.data().paymentStatus || "No Status";
      }
    }
  })
  .catch((error) => {
    console.error("Error fetching payment status: ", error);
  });