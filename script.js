function sendMail(e){
  e.preventDefault();
  let parms = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  // Send to yourself
  emailjs.send("service_4nlppna", "template_9mym0aw", parms)
    .then(() => {
      // Send auto-reply to user
      emailjs.send("service_4nlppna", "template_a3n2pwp", parms)
        .then(() => alert("Message Sent Successfully"))
        .catch((error) => {
          console.error("Auto-reply Error:", error);
          alert("Message sent, but auto-reply failed.");
        });
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      alert("Failed to send message");
    });
}