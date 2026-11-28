// Esperar a que el DOM esté completamente cargado (Clase 07)
document.addEventListener('DOMContentLoaded', function () {
  // =========================================================
  // 1. ESTRUCTURA DE DATOS PARA LAS OBRAS (Clases 09 y 10)
  // =========================================================
  const obras = [
    {
      titulo: 'La Cordillera (1999)',
      descripcion: 'Óleo monumental adquirido por el Banco Central de Austria (OeNB) que marcó un hito en su consagración europea.',
      imagen: 'img/cordillera.jpg',
      esMontana: true,
      esMar: false,
      esMonumental: true
    },
    {
      titulo: 'El Mar II (2005)',
      descripcion: 'Pintura monumental basada en el Océano Atlántico. Vendida por USD 865.000 en 2010 a un grupo español.',
      imagen: 'img/mar_2.jpg',
      esMontana: false,
      esMar: true,
      esMonumental: true
    },
    {
      titulo: 'Cosmigonon (2016)',
      descripcion: 'Considerada su obra cumbre, fue adquirida en Europa por USD 1.500.000 marcando la cotización más alta para un artista argentino vivo.',
      imagen: 'img/cosmigonon.jpg',
      esMontana: true,
      esMar: false,
      esMonumental: true
    },
    {
      titulo: 'Glaciar Perito Moreno (2017)',
      descripcion: 'Lienzo monumental de 12 x 2 metros que retrata la inmensidad del glaciar patagónico.',
      imagen: 'img/perito_moreno.webp',
      esMontana: true,
      esMar: false,
      esMonumental: true
    },
    {
      titulo: 'Point Of No Return II (2005)',
      descripcion: 'Pintada tras una larga expedición en la cordillera austríaca de Nordkette en los Alpes del Tirol.',
      imagen: 'img/retorno_2.jpg',
      esMontana: true,
      esMar: false,
      esMonumental: false
    },
    {
      titulo: 'The Triumph Of Nature (2006)',
      descripcion: 'Exposición emblemática que reúne grandes lienzos sobre agua, hielo y desiertos expuestos en Viena.',
      imagen: 'img/naturaleza.jpg',
      esMontana: false,
      esMar: true,
      esMonumental: false
    }
  ];

  // =========================================================
  // 2. VENTANA MODAL CON SWEETALERT2 PARA LA GALERÍA
  // =========================================================
  const botonesDetalle = document.querySelectorAll('.btn-detalle, .boton-principal');

if (botonesDetalle.length > 0) {
  botonesDetalle.forEach(function (boton, indice) {
    boton.addEventListener('click', function (e) {
      e.preventDefault();

      const obra = obras[indice];
      if (obra) {
        Swal.fire({
          title: obra.titulo,
          text: obra.descripcion,
          imageUrl: obra.imagen,
          imageAlt: obra.titulo,
          imageWidth: 600, // Quitamos imageHeight para evitar que se aplane
          confirmButtonText: 'Cerrar Ficha',
          confirmButtonColor: '#0477BF'
        });
      }
    });
  });
}

  // =========================================================
  // 3. FILTRADO DE CATEGORÍAS EN LA GALERÍA (Clases 08, 09, 11 y 14)
  // =========================================================
  const botonesFiltro = document.querySelectorAll('.boton-filtro');
  const tarjetasObra = document.querySelectorAll('.tarjeta-obra, .obra-tarjeta');

  if (botonesFiltro.length > 0) {
    botonesFiltro.forEach(function (boton, indiceBoton) {
      boton.addEventListener('click', function () {
        // Quitar la clase 'activo' a todos los botones
        botonesFiltro.forEach(function (b) {
          b.classList.remove('activo');
        });

        // Agregar la clase 'activo' al botón presionado
        this.classList.add('activo');

        // Mostrar u ocultar tarjetas según la categoría seleccionada
        tarjetasObra.forEach(function (tarjeta, indiceTarjeta) {
          const obra = obras[indiceTarjeta];
          if (!obra) return;

          const coincideCategoria =
            indiceBoton === 0 ||
            (indiceBoton === 1 && obra.esMontana) ||
            (indiceBoton === 2 && obra.esMar) ||
            (indiceBoton === 3 && obra.esMonumental);

          tarjeta.style.display = coincideCategoria ? 'flex' : 'none';
        });
      });
    });
  }

  // =========================================================
  // 4. VALIDACIÓN DE FORMULARIO CON SWEETALERT2 (Clase 22)
  // =========================================================
  const formulario = document.querySelector('#formulario-contacto');

  if (formulario) {
    formulario.addEventListener('submit', function (evento) {
      // Evitar envío por defecto (Clases 07 y 22)
      evento.preventDefault();

      const inputNombre = document.querySelector('#campo-nombre');
      const inputCorreo = document.querySelector('#campo-correo');
      const inputAsunto = document.querySelector('#campo-asunto');
      const inputMensaje = document.querySelector('#campo-mensaje');

      const nombre = inputNombre ? inputNombre.value.trim() : '';
      const correo = inputCorreo ? inputCorreo.value.trim() : '';
      const asunto = inputAsunto ? inputAsunto.value.trim() : '';
      const mensaje = inputMensaje ? inputMensaje.value.trim() : '';

      const errores = [];

      if (nombre === '') {
        errores.push('El campo <strong>Nombre</strong> es obligatorio.');
      }
      if (correo === '' || !correo.includes('@') || !correo.includes('.com')) {
        errores.push('Ingresa un <strong>correo electrónico válido</strong> (debe contener "@" y ".com").');
      }
      if (asunto === '') {
        errores.push('El campo <strong>Asunto</strong> no puede estar vacío.');
      }
      if (mensaje.length < 10) {
        errores.push('El <strong>mensaje</strong> debe contener al menos 10 caracteres.');
      }

      if (errores.length > 0) {
        // Alerta de error con SweetAlert2
        Swal.fire({
          icon: 'error',
          title: 'Formulario Incompleto',
          html: errores.join('<br />'),
          confirmButtonText: 'Revisar datos',
          confirmButtonColor: '#0477BF'
        });
      } else {
        // Alerta de éxito con SweetAlert2
        Swal.fire({
          icon: 'success',
          title: '¡Consulta Enviada!',
          text: 'Gracias por ponerte en contacto. Te responderemos a la brevedad.',
          confirmButtonText: 'Aceptar',
          confirmButtonColor: '#0477BF'
        });
        formulario.reset();
      }
    });
  }
});