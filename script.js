// ---------------- EMAILJS INIT ----------------
(function() {
  emailjs.init("dic8wsnZs4woS12BT"); // ✅ Your EmailJS Public Key
})();

// ---------------- REGISTER FUNCTION ----------------
function register(e) {
  if (e) e.preventDefault(); // prevent page refresh if called from form submit

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const course = document.getElementById("course").value;
  const msg = document.getElementById("msg");

  msg.style.display = "block";
  msg.style.color = "red";

  /* -------- VALIDATION -------- */
  if (!name || !email || !phone || !course) {
    msg.innerText = "❌ All fields are required";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    msg.innerText = "❌ Enter valid email address";
    return;
  }

  if (phone.length < 10) {
    msg.innerText = "❌ Enter valid phone number";
    return;
  }

  /* -------- GET COURSE DETAILS -------- */
  let selectedCourseData = JSON.parse(localStorage.getItem("selectedCourse")) || {};
  let courseContent = "";

  if (selectedCourseData.course_name === course) {
    if (selectedCourseData.duration) {
      courseContent += `Duration: ${selectedCourseData.duration}\n`;
    }
    if (selectedCourseData.fees) {
      courseContent += `Fees: ${selectedCourseData.fees}\n\n`;
    }
    if (selectedCourseData.advantages) {
      courseContent += `Advantages:\n`;
      selectedCourseData.advantages.forEach(a => { courseContent += "• " + a + "\n"; });
    }
    if (selectedCourseData.benefits) {
      courseContent += `\nBenefits:\n`;
      selectedCourseData.benefits.forEach(b => { courseContent += "• " + b + "\n"; });
    }
    if (selectedCourseData.curriculum) {
      courseContent += `\nCurriculum:\n`;
      selectedCourseData.curriculum.forEach(c => { courseContent += "• " + c + "\n"; });
    }
  }

  /* -------- SAVE TO LOCAL STORAGE -------- */
  let data = JSON.parse(localStorage.getItem("linaStudents")) || [];
  data.push({ name, email, phone, course });
  localStorage.setItem("linaStudents", JSON.stringify(data));

  /* -------- SEND EMAIL -------- */
  emailjs.send(
    "service_aw4aqu6",   // ✅ Your Service ID
    "template_p453lmr",  // ✅ Your Template ID
    {
      user_name: name,
      user_email: email,
      phone: phone,
      course_name: course,
      course_details: courseContent
    }
  ).then(() => {
    msg.style.color = "lightgreen";
    msg.innerText = "✅ Registration successful! Confirmation email sent.";

    // CLEAR FIELDS
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("course").value = "";
    localStorage.removeItem("selectedCourse"); // remove after use
  }).catch(() => {
    msg.style.color = "red";
    msg.innerText = "❌ Registration saved but email failed.";
  });
}

// ---------------- AUTO-FILL COURSE IF SELECTED FROM COURSES PAGE ----------------
window.addEventListener("DOMContentLoaded", () => {
  const courseSelect = document.getElementById("course");
  const selectedCourseData = JSON.parse(localStorage.getItem("selectedCourse"));
  if (selectedCourseData && selectedCourseData.course_name) {
    courseSelect.value = selectedCourseData.course_name;
  }
});