// Inicializa EmailJS con tu Public Key
emailjs.init("HkrIHaFs8MLrxhFaj");

document.addEventListener("DOMContentLoaded", () => {
  // FORMULARIO DE DATOS PERSONALES
  const datosForm = document.getElementById("datosForm");
  if (datosForm) {
    datosForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const datos = {
        ci: document.getElementById("ci").value,
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        direccion: document.getElementById("direccion").value,
        sexo: document.getElementById("sexo").value,
        ciudad: document.getElementById("ciudad").value,
        telefono: document.getElementById("telefono").value,
        fechaNacimiento: document.getElementById("fechaNacimiento").value,
        correo: document.getElementById("correo").value,
      };

      localStorage.setItem("datosPersonales", JSON.stringify(datos));
      alert("✅ Datos personales guardados correctamente.");
      datosForm.reset();
    });
  }

  // FORMULARIO DE ENCUESTA
  const encuestaForm = document.getElementById("encuestaForm");
  if (encuestaForm) {
    encuestaForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const encuesta = {
        musica: document.getElementById("musica").value,
        deportes: document.getElementById("deportes").value,
        estudios: document.getElementById("estudios").value,
        laborales: document.getElementById("laborales").value,
        otros: document.getElementById("otros").value,
      };

      const datosPersonales = JSON.parse(localStorage.getItem("datosPersonales"));

      if (!datosPersonales) {
        alert("⚠️ Primero debes completar el formulario de datos personales.");
        return;
      }

      const datosCompletos = {
        ...datosPersonales,
        ...encuesta
      };

      emailjs.send("service_yqgg5al", "template_z05axon", datosCompletos)
        .then(() => {
          alert("✅ Encuesta y datos personales enviados correctamente.");
          encuestaForm.reset();
          localStorage.removeItem("datosPersonales");
        })
        .catch((error) => {
          console.error("Error:", error);
          alert("❌ Hubo un error al enviar los datos.");
        });
    });
  }
});