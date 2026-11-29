/* global window, document, localStorage, NodeFilter, MutationObserver, CustomEvent, queueMicrotask */
// Local ES/EN translations. No external translation service or user-input transmission.
window.NomadLocaleConfig = {
  dictionary: {
    'Unirme a la lista de espera': 'Join the waitlist',
    'Revisa tus ofertas en Mis citas.':
      'Check My appointments for your offers.',
    'Lista de espera': 'Waitlist',
    'En espera': 'Waiting',
    'Cupo disponible': 'Slot available',
    'Oferta vencida': 'Offer expired',
    'Cupo reservado': 'Slot booked',
    'Horario ofrecido': 'Offered time',
    'Confirma antes de': 'Confirm before',
    'Confirmar cupo': 'Confirm slot',
    'Encuentra tu lugar.': 'Find your place.',
    'Conecta tu día.': 'Connect your day.',
    'Elige servicio, profesional y horario. Tu agenda también evoluciona.':
      'Choose a service, professional and time. Your schedule evolves too.',
    'Probar demo': 'Try demo',
    'Explorar negocios': 'Explore businesses',
    'Explorar negocios ↗': 'Explore businesses ↗',
    'Cómo reservar': 'How to book',
    'Barbería de ejemplo': 'Example barbershop',
    'Demo sin registro': 'No-sign-up demo',
    '¿Qué toca hoy?': 'What is on today?',
    'Elegir horario': 'Choose a time',
    'Recorrido de la demo': 'Demo journey',
    Servicio: 'Service',
    Horario: 'Time slot',
    Agenda: 'Schedule',
    'Explora negocios.': 'Explore businesses.',
    'Consulta servicios, precios y disponibilidad en el catálogo.':
      'Browse services, prices and availability in the catalog.',
    '¿Qué negocio buscas?': 'Which business are you looking for?',
    'Nombre del negocio': 'Business name',
    'Buscar negocios': 'Search businesses',
    'Ver todos los negocios': 'View all businesses',
    'Una cita,': 'One appointment,',
    'tres decisiones.': 'three choices.',
    'Elige el servicio': 'Choose the service',
    'Revisa el precio, la duración y las reseñas del negocio.':
      'Check the price, duration and business reviews.',
    'Encuentra un horario': 'Find a time',
    'Selecciona al profesional y consulta su disponibilidad.':
      'Choose a professional and check their availability.',
    'Confirma tu reserva': 'Confirm your booking',
    'Inicia sesión y guarda la cita en tu cuenta.':
      'Sign in and save the appointment to your account.',
    'De tu cita': 'From your appointment',
    'a toda tu agenda.': 'to your whole schedule.',
    'Probar la agenda del negocio': 'Try the business schedule',
    'Demo con datos ficticios. No se crean reservas reales.':
      'Demo with fictional data. No real bookings are created.',
    'Ten tus citas a mano.': 'Keep your appointments handy.',
    'Consulta los detalles, cancela si cambian tus planes y comparte tu experiencia después de la visita.':
      'Check the details, cancel if your plans change and share your experience after your visit.',
    'Ir a mis citas': 'Go to my appointments',
    'Organiza tu agenda.': 'Organize your schedule.',
    'Gestiona servicios, equipo, horarios y reservas desde el panel de tu negocio.':
      'Manage services, staff, schedules and bookings from your business dashboard.',
    'Gestionar mi negocio': 'Manage my business',
    'Prueba el siguiente nivel.': 'Try the next level.',
    'Una barbería ficticia. Dos vistas de la misma reserva.':
      'A fictional barbershop. Two views of the same booking.',
    'Reiniciar demo': 'Reset demo',
    'Vistas de la demo': 'Demo views',
    'Reservar como cliente': 'Book as a customer',
    'Agenda del negocio': 'Business schedule',
    Reservar: 'Book',
    'Ver agenda': 'View schedule',
    'Sin registro. Datos de ejemplo.': 'No sign-up. Example data.',
    Barbería: 'Barbershop',
    'de ejemplo.': 'example.',
    'Reserva un servicio y cambia a la agenda para gestionarlo.':
      'Book a service, then switch to the schedule to manage it.',
    Duración: 'Duration',
    'Precio de ejemplo': 'Example price',
    'Esta prueba no crea citas reales, no cobra ni contacta a nadie.':
      'This demo does not create real appointments, charge payments or contact anyone.',
    'Tu cita ya tiene lugar.': 'Your appointment has a place.',
    'Reserva de ejemplo:': 'Example booking:',
    'Ver en la agenda': 'View in the schedule',
    'Probar otra reserva': 'Try another booking',
    'Pasos de la reserva': 'Booking steps',
    Profesional: 'Professional',
    Confirmación: 'Confirmation',
    'Elige tu servicio.': 'Choose your service.',
    'Conecta con tu profesional.': 'Connect with your professional.',
    'Profesional de ejemplo': 'Example professional',
    'Encuentra tu momento.': 'Find your moment.',
    'Fecha de ejemplo': 'Example date',
    'Elige una fecha entre mañana y los próximos 30 días.':
      'Choose a date between tomorrow and the next 30 days.',
    'Horarios disponibles': 'Available time slots',
    'No quedan horarios. Prueba otro día o profesional.':
      'No time slots remain. Try another day or professional.',
    'Todo listo para tu cita.': 'Everything is ready for your appointment.',
    Fecha: 'Date',
    Hora: 'Time',
    'Al confirmar solo se crea una reserva ficticia en esta pestaña.':
      'Confirming only creates a fictional booking in this tab.',
    Volver: 'Back',
    Continuar: 'Continue',
    'Crear cita de ejemplo': 'Create an example appointment',
    'Tu día, conectado.': 'Your day, connected.',
    'Confirma o cancela citas. Los horarios se actualizan en la reserva.':
      'Confirm or cancel appointments. Available booking times update accordingly.',
    'Todo el equipo': 'All staff',
    Confirmar: 'Confirm',
    Cancelar: 'Cancel',
    'No hay citas para esta selección. Crea una desde la vista de cliente.':
      'No appointments match this selection. Create one from the customer view.',
    'La confirmación, lista para compartir.':
      'The confirmation, ready to share.',
    'Prepara un mensaje con la cita que acabas de crear.':
      'Prepare a message with the appointment you just created.',
    'Ocultar mensaje': 'Hide message',
    'Preparar mensaje de WhatsApp': 'Prepare a WhatsApp message',
    'Mensaje de ejemplo': 'Example message',
    'Abrir WhatsApp': 'Open WhatsApp',
    'Elegirás el destinatario en WhatsApp. No se envía automáticamente.':
      'You will choose the recipient in WhatsApp. It is not sent automatically.',
    'Todo es temporal: al recargar se reinicia. Para una reserva real, usa el catálogo.':
      'Everything is temporary and resets on reload. For a real booking, use the catalog.',
    'Explorar catálogo de negocios': 'Explore the business catalog',
    'Quiero un sistema para mi negocio': 'I want a system for my business',
    'Corte de cabello': 'Haircut',
    'Diseño de barba': 'Beard styling',
    'Corte y barba': 'Haircut and beard',
    'Servicio de ejemplo': 'Example service',
    Pendiente: 'Pending',
    Confirmada: 'Confirmed',
    Cancelada: 'Cancelled',
    Completada: 'Completed',
    'No asistió': 'No-show',
    pendiente: 'pending',
    confirmada: 'confirmed',
    cancelada: 'cancelled',
    'Cita confirmada en la demo. No se envió ningún mensaje.':
      'Appointment confirmed in the demo. No message was sent.',
    'Cita cancelada en la demo. El horario vuelve a estar disponible.':
      'Appointment cancelled in the demo. The time slot is available again.',
    'Demo reiniciada. Los cambios solo existen en esta pestaña.':
      'Demo reset. Changes only exist in this tab.',
    'Ese horario ya no está disponible. Elige otro.':
      'That time slot is no longer available. Choose another.',
    'Cita de ejemplo creada. Puedes verla en la agenda del negocio.':
      'Example appointment created. You can view it in the business schedule.',
    'Hola. Tu cita de ejemplo para': 'Hello. Your example appointment for',
    con: 'with',
    está: 'is',
    '. Fecha:': '. Date:',
    '. Hora:': '. Time:',
    '. Este mensaje pertenece a una demostración.':
      '. This message belongs to a demonstration.',
    'Tu agenda empieza aquí.': 'Your schedule starts here.',
    'Reserva con los negocios que eliges y consulta tus citas desde tu cuenta.':
      'Book with the businesses you choose and view your appointments from your account.',
    'Horarios disponibles al reservar': 'Available times when booking',
    'Historial de citas y reseñas': 'Appointment and review history',
    'Un panel para gestionar tu negocio': 'A dashboard to manage your business',
    'QUÉ BUENO VERTE': 'GOOD TO SEE YOU',
    'Vuelve a tu espacio.': 'Welcome back to your space.',
    'Inicia sesión para continuar con tu cuenta.':
      'Sign in to continue with your account.',
    'Correo electrónico': 'Email address',
    Contraseña: 'Password',
    'Iniciando sesión…': 'Signing in…',
    'Iniciar sesión': 'Sign in',
    '¿Aún no tienes cuenta?': "Don't have an account yet?",
    'Crea una cuenta': 'Create an account',
    'Tu cuenta está lista. Inicia sesión para continuar.':
      'Your account is ready. Sign in to continue.',
    'TU TIEMPO MERECE UN LUGAR': 'YOUR TIME DESERVES A PLACE',
    'Empieza por ti.': 'Start with yourself.',
    'Crea tu cuenta en BooklyPro.': 'Create your BooklyPro account.',
    Nombre: 'Name',
    Apellido: 'Last name',
    'Al menos 12 caracteres; máximo 72 bytes UTF-8.':
      'At least 12 characters; no more than 72 UTF-8 bytes.',
    'Creando tu cuenta…': 'Creating your account…',
    'Crear cuenta': 'Create account',
    '¿Ya tienes cuenta?': 'Already have an account?',
    'Inicia sesión': 'Sign in',
    'Introduce un correo válido.': 'Enter a valid email address.',
    'La contraseña es demasiado larga.': 'The password is too long.',
    'La contraseña no puede superar 72 bytes UTF-8.':
      'The password cannot exceed 72 UTF-8 bytes.',
    'Introduce tu contraseña.': 'Enter your password.',
    'Introduce tu nombre.': 'Enter your first name.',
    'Introduce tu apellido.': 'Enter your last name.',
    'Usa al menos 12 caracteres.': 'Use at least 12 characters.',
    'BooklyPro, inicio': 'BooklyPro, home',
    'Saltar al contenido': 'Skip to content',
    Menú: 'Menu',
    'Navegación principal': 'Main navigation',
    'Mi espacio': 'My space',
    'Reservas y gestión de negocios.': 'Bookings and business management.',
    'Explorar el catálogo': 'Explore the catalog',
    'Cerramos la sesión en este navegador. No pudimos confirmar la revocación remota; el token expirará según su vigencia.':
      'You have been signed out in this browser. We could not confirm remote revocation; the token will expire according to its validity period.',
    'MI ESPACIO': 'MY SPACE',
    'Panel personal': 'Personal dashboard',
    Inicio: 'Home',
    'Mis citas': 'My appointments',
    'Mis negocios': 'My businesses',
    'Hola,': 'Hello,',
    'Cerrando sesión…': 'Signing out…',
    'Cerrar sesión': 'Sign out',
    GESTIÓN: 'MANAGEMENT',
    'Organiza tus servicios, equipo y reservas.':
      'Organize your services, staff and bookings.',
    'Crear negocio': 'Create business',
    'Negocio creado. Estamos actualizando los permisos de tu sesión.':
      'Business created. We are updating your session permissions.',
    'Actualizar sesión': 'Refresh session',
    'Aún no tienes negocios': 'You do not have any businesses yet',
    'Crea tu primer negocio para comenzar.':
      'Create your first business to get started.',
    'Sin dirección': 'No address',
    Gestionar: 'Manage',
    'Acceso no permitido': 'Access not allowed',
    'Solo puedes gestionar negocios de los que eres propietario. Vuelve a Mis negocios.':
      'You can only manage businesses you own. Return to My businesses.',
    '← Mis negocios': '← My businesses',
    'Negocio inactivo. No acepta nuevas reservas ni cambios de servicios, empleados u horarios.':
      'Inactive business. It does not accept new bookings or changes to services, employees or schedules.',
    'Gestionar negocio': 'Manage business',
    Resumen: 'Summary',
    Servicios: 'Services',
    Empleados: 'Employees',
    Horarios: 'Schedules',
    Reservas: 'Bookings',
    'Servicios activos': 'Active services',
    'Empleados activos': 'Active employees',
    'Próximas reservas': 'Upcoming bookings',
    'Resumen del negocio': 'Business overview',
    'Sin descripción': 'No description',
    'Zona horaria:': 'Time zone:',
    'Moneda:': 'Currency:',
    'Editar negocio': 'Edit business',
    'Desactivar negocio': 'Deactivate business',
    'Negocio actualizado.': 'Business updated.',
    '¿Desactivar negocio?': 'Deactivate business?',
    'Dejará de aparecer al público y de aceptar reservas. La API no ofrece reactivación.':
      'It will no longer appear publicly or accept bookings. The API does not support reactivation.',
    Desactivar: 'Deactivate',
    'Campo obligatorio.': 'Required field.',
    'Teléfono inválido.': 'Invalid phone number.',
    Descripción: 'Description',
    Teléfono: 'Phone number',
    Dirección: 'Address',
    'URL de imagen': 'Image URL',
    'Usa una URL HTTP(S) válida.': 'Use a valid HTTP(S) URL.',
    Precio: 'Price',
    'Usa un precio positivo o cero, con máximo dos decimales.':
      'Use a positive price or zero, with no more than two decimal places.',
    'Duración (minutos)': 'Duration (minutes)',
    'Usa un entero entre 1 y 1440.': 'Use a whole number between 1 and 1440.',
    Nombres: 'First names',
    Apellidos: 'Last names',
    Correo: 'Email',
    'Correo inválido.': 'Invalid email address.',
    'Valor inválido.': 'Invalid value.',
    'Opcional. Máximo 5000 caracteres.':
      'Optional. No more than 5000 characters.',
    'Usa punto decimal, por ejemplo 8.50.':
      'Use a decimal point, for example 8.50.',
    'Entre 1 y 1440 minutos, sin decimales.':
      'Between 1 and 1440 minutes, with no decimals.',
    'Guardando…': 'Saving…',
    Guardar: 'Save',
    'Cerrar formulario': 'Close form',
    'Servicios asignados a': 'Services assigned to',
    'Sin servicios asignados.': 'No services assigned.',
    Activo: 'Active',
    Inactivo: 'Inactive',
    Activa: 'Active',
    Inactiva: 'Inactive',
    Quitar: 'Remove',
    Asignar: 'Assign',
    'Activa el empleado en un negocio activo para asignar nuevos servicios.':
      'Activate the employee in an active business to assign new services.',
    'Cambios guardados.': 'Changes saved.',
    servicio: 'service',
    empleado: 'employee',
    Crear: 'Create',
    Editar: 'Edit',
    'Sin servicios': 'No services',
    'Sin empleados': 'No employees',
    'Crea tu primer servicio para comenzar.':
      'Create your first service to get started.',
    'Crea tu primer empleado para comenzar.':
      'Create your first employee to get started.',
    Reactivar: 'Reactivate',
    'Dejará de estar disponible para nuevas reservas. Se conservará su historial.':
      'It will no longer be available for new bookings. Its history will be preserved.',
    'Usa HH:mm.': 'Use HH:mm.',
    'El cierre debe ser posterior al inicio, sin turnos nocturnos.':
      'Closing time must be after opening time; overnight shifts are not supported.',
    'El negocio está cerrado este día. Desactiva el día del empleado o actualiza primero el horario del negocio.':
      "The business is closed on this day. Disable the employee's day or update the business hours first.",
    'Horario del empleado': 'Employee schedule',
    'Horario del negocio': 'Business hours',
    'Copiar lunes a martes–viernes': 'Copy Monday to Tuesday–Friday',
    'Cerrar toda la semana': 'Close the entire week',
    'Los cambios se aplican al pulsar Guardar semana.':
      'Changes are applied when you select Save week.',
    abierto: 'open',
    Disponible: 'Available',
    Abierto: 'Open',
    Cerrado: 'Closed',
    'Negocio:': 'Business:',
    Apertura: 'Opening',
    Fin: 'End',
    Cierre: 'Closing',
    'Guardar semana': 'Save week',
    'No se pudo guardar: revisa que los horarios del empleado estén dentro de la apertura del negocio y que el negocio siga activo. Ningún horario se ha cambiado.':
      "Could not save: check that the employee's schedule falls within business hours and that the business remains active. No hours have been changed.",
    'Horario guardado.': 'Schedule saved.',
    'Consultando el horario del negocio…': 'Checking business hours…',
    'Horarios semanales': 'Weekly schedules',
    'Los días desmarcados estarán cerrados. El horario del empleado debe quedar dentro de la apertura del negocio; el servidor comprobará los conflictos.':
      "Unchecked days will be closed. The employee's schedule must fall within business hours; the server will check for conflicts.",
    'Editar horario de': 'Edit schedule for',
    Negocio: 'Business',
    '(inactivo)': '(inactive)',
    'Los horarios no están disponibles mientras el negocio esté inactivo.':
      'Schedules are unavailable while the business is inactive.',
    'Activa el empleado para consultar y editar su horario. Sus horarios existentes se conservan.':
      'Activate the employee to view and edit their schedule. Existing hours are preserved.',
    Completar: 'Complete',
    'Marcar no asistencia': 'Mark as no-show',
    'Reservas del negocio': 'Business bookings',
    'Fechas y horas en': 'Dates and times in',
    Estado: 'Status',
    Todos: 'All',
    Empleado: 'Employee',
    Filtrar: 'Filter',
    'Limpiar filtros': 'Clear filters',
    'Si otra persona cambió la reserva, la lista se habrá actualizado. Revisa su estado antes de intentar otra acción.':
      'If someone else changed the booking, the list will have been refreshed. Check its status before trying another action.',
    'Sin reservas': 'No bookings',
    'No hay reservas que coincidan con estos filtros.':
      'No bookings match these filters.',
    'Cliente:': 'Customer:',
    'Empleado:': 'Employee:',
    'Notas:': 'Notes:',
    Anterior: 'Previous',
    Siguiente: 'Next',
    Página: 'Page',
    de: 'of',
    reservas: 'bookings',
    '¿Cancelar reserva?': 'Cancel booking?',
    '¿Marcar que el cliente no asistió?': 'Mark the customer as a no-show?',
    'La reserva pasará a un estado definitivo. Esta acción no puede deshacerse.':
      'The booking will move to a final status. This action cannot be undone.',
    Lunes: 'Monday',
    Martes: 'Tuesday',
    Miércoles: 'Wednesday',
    Jueves: 'Thursday',
    Viernes: 'Friday',
    Sábado: 'Saturday',
    Domingo: 'Sunday',
    'DESCUBRE BOOKLYPRO': 'DISCOVER BOOKLYPRO',
    'Encuentra tu próximo lugar.': 'Find your next place.',
    'Negocios, personas y servicios. Elige con toda la información.':
      'Businesses, people and services. Make an informed choice.',
    'Buscar por nombre': 'Search by name',
    '¿Qué lugar estás buscando?': 'Which place are you looking for?',
    Buscar: 'Search',
    'Buscando negocios…': 'Searching businesses…',
    'negocio disponible': 'business available',
    'negocios disponibles': 'businesses available',
    'Para descubrir, a tu ritmo.': 'Discover at your own pace.',
    'Todavía no hay resultados': 'No results yet',
    'Prueba con otro nombre para encontrar tu próximo lugar.':
      'Try another name to find your next place.',
    'Los negocios disponibles aparecerán aquí.':
      'Available businesses will appear here.',
    'DESCUBRE ESTE LUGAR': 'DISCOVER THIS PLACE',
    'Dirección por confirmar': 'Address to be confirmed',
    'Conoce sus servicios, su equipo y las experiencias de sus clientes.':
      'Discover their services, staff and customer experiences.',
    'Ver negocio': 'View business',
    'Paginación de negocios': 'Business pagination',
    '← Anterior': '← Previous',
    'Siguiente →': 'Next →',
    'Negocio no encontrado': 'Business not found',
    'Comprueba el enlace o explora los negocios disponibles.':
      'Check the link or explore available businesses.',
    'Volver a negocios →': 'Back to businesses →',
    'Cargando el negocio…': 'Loading business…',
    '← Todos los negocios': '← All businesses',
    'CONOCE TU PRÓXIMO LUGAR': 'DISCOVER YOUR NEXT PLACE',
    'Conoce los servicios y al equipo de este negocio.':
      "Meet this business's services and staff.",
    'Reservar cita': 'Book appointment',
    'Secciones del negocio': 'Business sections',
    Equipo: 'Staff',
    Reseñas: 'Reviews',
    'ENCUENTRA LO QUE NECESITAS': 'FIND WHAT YOU NEED',
    'Sus servicios': 'Their services',
    'Servicios por anunciar': 'Services to be announced',
    'Este negocio todavía no ha publicado sus servicios.':
      'This business has not published its services yet.',
    'LAS PERSONAS DETRÁS': 'THE PEOPLE BEHIND IT',
    'Conoce al equipo': 'Meet the staff',
    'Equipo por anunciar': 'Staff to be announced',
    'Aquí podrás conocer a los profesionales del negocio.':
      "Meet the business's professionals here.",
    'Parte del equipo': 'Part of the staff',
    'EXPERIENCIAS REALES': 'REAL EXPERIENCES',
    'Lo que dicen sus clientes': 'What their customers say',
    reseñas: 'reviews',
    'Cada historia empieza con alguien': 'Every story starts with someone',
    'Este negocio todavía no tiene reseñas.':
      'This business has no reviews yet.',
    'Mostrando las 5 reseñas más recientes.':
      'Showing the 5 most recent reviews.',
    'Comprueba el enlace antes de reservar.': 'Check the link before booking.',
    'No podemos consultar los horarios': 'We cannot check the schedule',
    'La zona horaria del negocio no está disponible. Contacta con el negocio.':
      "The business's time zone is unavailable. Contact the business.",
    'Inicia sesión para continuar con tu reserva. Las notas deberán introducirse de nuevo.':
      'Sign in to continue your booking. You will need to enter your notes again.',
    'Este horario acaba de ser reservado. Elige otro horario.':
      'This time slot has just been booked. Choose another time.',
    'Elige a tu profesional.': 'Choose your professional.',
    'Haz espacio en tu agenda.': 'Make room in your schedule.',
    'Encuentra tu horario.': 'Find your time slot.',
    'Revisa tu reserva.': 'Review your booking.',
    '← Volver al negocio': '← Back to business',
    'RESERVA EN': 'BOOK AT',
    'Todos los horarios corresponden a': 'All times are in',
    'Selección de la reserva': 'Booking selection',
    'Cargando servicios…': 'Loading services…',
    'No hay servicios disponibles': 'No services available',
    'Vuelve a consultar más adelante.': 'Please check again later.',
    'Consultando profesionales y sus servicios…':
      'Checking professionals and their services…',
    'No hay profesionales para este servicio':
      'No professionals for this service',
    'Puedes volver atrás y elegir otro servicio.':
      'You can go back and choose another service.',
    'Fecha de la cita': 'Appointment date',
    'Elige una fecha válida que no sea anterior a hoy en el negocio.':
      'Choose a valid date that is not before today at the business.',
    'Consultando disponibilidad…': 'Checking availability…',
    'No hay horarios disponibles para esta fecha.':
      'No times are available for this date.',
    'Vuelve atrás y selecciona otra fecha.': 'Go back and select another date.',
    'Elegir otra fecha': 'Choose another date',
    Atrás: 'Back',
    Paso: 'Step',
    'Después:': 'Next:',
    Profesionales: 'Professionals',
    'Profesional disponible para este servicio':
      'Professional available for this service',
    'Notas (opcional)': 'Notes (optional)',
    'Máximo 500 caracteres. Las notas no se guardan al pasar por login.':
      'No more than 500 characters. Notes are not saved when you go through sign-in.',
    'Confirmando…': 'Confirming…',
    'Confirmar cita': 'Confirm appointment',
    'Iniciar sesión para confirmar': 'Sign in to confirm',
    'PENDING · Pendiente de confirmación': 'PENDING · Awaiting confirmation',
    'Tu próximo momento está reservado.': 'Your next moment is booked.',
    'Tu reserva fue creada correctamente y está pendiente de confirmación.':
      'Your booking was created successfully and is awaiting confirmation.',
    'Ver mis citas': 'View my appointments',
    'Cita no encontrada': 'Appointment not found',
    'Comprueba el enlace o vuelve a Mis citas.':
      'Check the link or return to My appointments.',
    'Cargando la cita…': 'Loading appointment…',
    'Volver a Mis citas': 'Back to My appointments',
    'Tu cita fue cancelada.': 'Your appointment was cancelled.',
    'Gracias. Tu reseña fue publicada.':
      'Thank you. Your review was published.',
    'Ya dejaste una reseña para esta cita.':
      'You have already reviewed this appointment.',
    '← Mis citas': '← My appointments',
    'Detalle de tu cita': 'Your appointment details',
    'Importe reservado': 'Booked amount',
    Final: 'End',
    'Zona horaria': 'Time zone',
    Notas: 'Notes',
    'Sin notas.': 'No notes.',
    'Ir al negocio ↗': 'Go to business ↗',
    'Cancelar cita': 'Cancel appointment',
    'Tu experiencia cuenta': 'Your experience matters',
    'Dejar reseña': 'Leave a review',
    'TU AGENDA': 'YOUR SCHEDULE',
    'Filtrar por estado': 'Filter by status',
    'Cargando tus citas…': 'Loading your appointments…',
    citas: 'appointments',
    '. Las secciones muestran los resultados de esta página, ordenados por fecha.':
      ". The sections show this page's results, sorted by date.",
    'No hay citas con este estado.': 'No appointments have this status.',
    'Todavía no tienes citas en esta página.':
      'You do not have any appointments on this page yet.',
    'Explora negocios y encuentra tu próximo momento.':
      'Explore businesses and find your next moment.',
    'Próximas citas': 'Upcoming appointments',
    'No hay citas próximas en esta página.':
      'No upcoming appointments on this page.',
    Historial: 'History',
    'No hay citas de historial en esta página.':
      'No past appointments on this page.',
    'Paginación de citas': 'Appointment pagination',
    'TU CUENTA, TU ESPACIO': 'YOUR ACCOUNT, YOUR SPACE',
    'Bienvenido,': 'Welcome,',
    'Tu próxima cita': 'Your next appointment',
    'Consultando tu próxima cita…': 'Checking your next appointment…',
    'citas próximas al abrir este resumen.':
      'upcoming appointments when this overview was opened.',
    'No tienes citas próximas.': 'You have no upcoming appointments.',
    'Tu próximo momento empieza explorando negocios.':
      'Your next moment begins by exploring businesses.',
    'Valoración de 1 a 5': 'Rating from 1 to 5',
    'Comentario (opcional)': 'Comment (optional)',
    'Máximo 1000 caracteres.': 'No more than 1000 characters.',
    'Publicando…': 'Publishing…',
    'Publicar reseña': 'Publish review',
    'Publicando tu reseña…': 'Publishing your review…',
    'Importe reservado:': 'Booked amount:',
    'Ver detalles →': 'View details →',
    Obligatorio: 'Required',
    'Cargando…': 'Loading…',
    'Volver a intentar': 'Try again',
    'Escribe un teléfono válido, sin letras ni prefijos duplicados.':
      'Enter a valid phone number, without letters or repeated country codes.',
    'Revisa el país y la cantidad de dígitos del teléfono.':
      'Check the country and the number of phone digits.',
    'País del teléfono': 'Phone country',
    'Número existente: se conservará si no lo modificas.':
      'Existing number: it will be kept if you do not change it.',
    'Opcional. Escribe el número nacional; añadiremos el prefijo del país.':
      'Optional. Enter the national number; we will add the country code.',
    'Configura VITE_API_URL para conectar con BooklyPro.':
      'Configure VITE_API_URL to connect to BooklyPro.',
    'No pudimos conectar. Revisa tu conexión e inténtalo de nuevo.':
      'We could not connect. Check your connection and try again.',
    'El servicio no está disponible. Inténtalo de nuevo.':
      'The service is unavailable. Try again.',
    'No pudimos leer la respuesta del servicio.':
      'We could not read the service response.',
    'No pudimos validar tu sesión. Comprueba tus credenciales o vuelve a iniciar sesión.':
      'We could not validate your session. Check your credentials or sign in again.',
    'Ya existe una cuenta con ese correo.':
      'An account with that email already exists.',
    'Demasiados intentos. Espera unos minutos antes de volver a intentarlo.':
      'Too many attempts. Wait a few minutes before trying again.',
    'No tienes permiso para acceder a esta información.':
      'You do not have permission to access this information.',
    'No se pudo aplicar el cambio. Comprueba que el negocio y los elementos relacionados estén activos y que el estado no haya cambiado.':
      'The change could not be applied. Check that the business and related items are active and that the status has not changed.',
    'Este negocio no está disponible.': 'This business is unavailable.',
    'Esta cita no está disponible.': 'This appointment is unavailable.',
    'El estado de esta cita cambió y ya no permite esta acción. Actualiza el detalle.':
      "This appointment's status changed and no longer allows this action. Refresh the details.",
    'Solo puedes reseñar una cita completada.':
      'You can only review a completed appointment.',
    'Este negocio ya no acepta reservas.':
      'This business no longer accepts bookings.',
    'Este servicio ya no está disponible. Elige otro servicio.':
      'This service is no longer available. Choose another service.',
    'Este profesional ya no está disponible. Elige otro profesional.':
      'This professional is no longer available. Choose another professional.',
    'Este profesional ya no realiza el servicio. Vuelve atrás y elige otro.':
      'This professional no longer offers the service. Go back and choose another.',
    'La fecha ya pasó en el negocio. Elige otra fecha.':
      'The date has already passed at the business. Choose another date.',
    'Las selecciones de la reserva no coinciden. Revisa el servicio y el profesional.':
      'The booking selections do not match. Check the service and professional.',
    'Revisa los datos del formulario.': 'Check the form details.',
    'Ocurrió un problema. Inténtalo de nuevo.':
      'Something went wrong. Try again.',
    'Selecciona una valoración de 1 a 5.': 'Select a rating from 1 to 5.',
    'Usa como máximo 1000 caracteres.': 'Use no more than 1000 characters.',
    'Usa como máximo 500 caracteres.': 'Use no more than 500 characters.',
    '¿Seguro que quieres cancelar esta cita?':
      'Are you sure you want to cancel this appointment?',
    'El horario quedará disponible. Esta acción no se puede deshacer.':
      'The time slot will become available. This action cannot be undone.',
    'Sí, cancelar cita': 'Yes, cancel appointment',
    'Conservar cita': 'Keep appointment',
    'Guardando cambios…': 'Saving changes…',
    'No pudimos mostrar esta página.': 'We could not display this page.',
    'Recarga la aplicación para volver a intentarlo.':
      'Reload the app to try again.',
    'Volver al inicio': 'Back to home',
    '404 · NOS SALIMOS DEL CAMINO': '404 · WE LOST OUR WAY',
    'Este lugar no existe.': 'This place does not exist.',
    'Pero tu próximo lugar favorito puede estar a un clic.':
      'But your next favorite place may be one click away.',
    'Comprobando tu sesión…': 'Checking your session…',
    'Acceso restringido': 'Restricted access',
    'Tu cuenta no tiene acceso a esta sección.':
      'Your account cannot access this section.',
    minutos: 'minutes',
    minuto: 'minute',
    'Todo empieza por encontrar un buen lugar.':
      'It all starts with finding a good place.',
    'Tu cuenta': 'Your account',
    Descubre: 'Discover',
    'Haz espacio para algo bueno.': 'Make room for something good.',
    'Conoce negocios, sus servicios y las experiencias de otros clientes.':
      "Discover businesses, their services and other customers' experiences.",
    'Este espacio estará disponible pronto':
      'This space will be available soon',
    'Aquí podrás consultar y gestionar tus citas cuando se habilite la reserva online.':
      'You will be able to view and manage appointments here when online booking is available.',
    'Aquí podrás gestionar tus negocios cuando se habiliten las herramientas de administración.':
      'You will be able to manage businesses here when the administration tools are available.',
    'Mientras tanto, explora negocios ↗':
      'In the meantime, explore businesses ↗',
    'Inicia sesión para continuar.': 'Sign in to continue.',
    'La sesión ha finalizado.': 'Your session has ended.',
    'Isla de la Ascensión': 'Ascension Island',
    'Emiratos Árabes Unidos': 'United Arab Emirates',
    Afganistán: 'Afghanistan',
    'Antigua y Barbuda': 'Antigua & Barbuda',
    Anguila: 'Anguilla',
    'Samoa Americana': 'American Samoa',
    'Islas Aland': 'Åland Islands',
    Azerbaiyán: 'Azerbaijan',
    'Bosnia y Herzegovina': 'Bosnia & Herzegovina',
    Bangladés: 'Bangladesh',
    Bélgica: 'Belgium',
    Baréin: 'Bahrain',
    Benín: 'Benin',
    'San Bartolomé': 'St. Barthélemy',
    Bermudas: 'Bermuda',
    Brunéi: 'Brunei',
    'Caribe neerlandés': 'Caribbean Netherlands',
    Brasil: 'Brazil',
    Bután: 'Bhutan',
    Botsuana: 'Botswana',
    Bielorrusia: 'Belarus',
    Belice: 'Belize',
    Canadá: 'Canada',
    'Islas Cocos': 'Cocos (Keeling) Islands',
    'República Democrática del Congo': 'Congo - Kinshasa',
    'República Centroafricana': 'Central African Republic',
    Congo: 'Congo - Brazzaville',
    Suiza: 'Switzerland',
    'Islas Cook': 'Cook Islands',
    Camerún: 'Cameroon',
    'Cabo Verde': 'Cape Verde',
    Curazao: 'Curaçao',
    'Isla de Navidad': 'Christmas Island',
    Chipre: 'Cyprus',
    Chequia: 'Czechia',
    Alemania: 'Germany',
    Yibuti: 'Djibouti',
    Dinamarca: 'Denmark',
    'República Dominicana': 'Dominican Republic',
    Argelia: 'Algeria',
    Egipto: 'Egypt',
    'Sáhara Occidental': 'Western Sahara',
    España: 'Spain',
    Etiopía: 'Ethiopia',
    Finlandia: 'Finland',
    Fiyi: 'Fiji',
    'Islas Malvinas': 'Falkland Islands',
    'Islas Feroe': 'Faroe Islands',
    Francia: 'France',
    Gabón: 'Gabon',
    'Reino Unido': 'United Kingdom',
    Granada: 'Grenada',
    'Guayana Francesa': 'French Guiana',
    Guernesey: 'Guernsey',
    Groenlandia: 'Greenland',
    Guadalupe: 'Guadeloupe',
    'Guinea Ecuatorial': 'Equatorial Guinea',
    Grecia: 'Greece',
    'Guinea-Bisáu': 'Guinea-Bissau',
    'RAE de Hong Kong (China)': 'Hong Kong SAR China',
    Croacia: 'Croatia',
    Haití: 'Haiti',
    Hungría: 'Hungary',
    Irlanda: 'Ireland',
    'Isla de Man': 'Isle of Man',
    'Territorio Británico del Océano Índico': 'British Indian Ocean Territory',
    Irak: 'Iraq',
    Irán: 'Iran',
    Islandia: 'Iceland',
    Italia: 'Italy',
    Jordania: 'Jordan',
    Japón: 'Japan',
    Kenia: 'Kenya',
    Kirguistán: 'Kyrgyzstan',
    Camboya: 'Cambodia',
    Comoras: 'Comoros',
    'San Cristóbal y Nieves': 'St. Kitts & Nevis',
    'Corea del Norte': 'North Korea',
    'Corea del Sur': 'South Korea',
    'Islas Caimán': 'Cayman Islands',
    Kazajistán: 'Kazakhstan',
    Líbano: 'Lebanon',
    'Santa Lucía': 'St. Lucia',
    Lesoto: 'Lesotho',
    Lituania: 'Lithuania',
    Luxemburgo: 'Luxembourg',
    Letonia: 'Latvia',
    Libia: 'Libya',
    Marruecos: 'Morocco',
    Mónaco: 'Monaco',
    Moldavia: 'Moldova',
    'San Martín': 'St. Martin',
    'Islas Marshall': 'Marshall Islands',
    'Macedonia del Norte': 'North Macedonia',
    'Myanmar (Birmania)': 'Myanmar (Burma)',
    'RAE de Macao (China)': 'Macao SAR China',
    'Islas Marianas del Norte': 'Northern Mariana Islands',
    Martinica: 'Martinique',
    Mauricio: 'Mauritius',
    Maldivas: 'Maldives',
    Malaui: 'Malawi',
    México: 'Mexico',
    Malasia: 'Malaysia',
    'Nueva Caledonia': 'New Caledonia',
    Níger: 'Niger',
    'Isla Norfolk': 'Norfolk Island',
    'Países Bajos': 'Netherlands',
    Noruega: 'Norway',
    'Nueva Zelanda': 'New Zealand',
    Omán: 'Oman',
    Panamá: 'Panama',
    Perú: 'Peru',
    'Polinesia Francesa': 'French Polynesia',
    'Papúa Nueva Guinea': 'Papua New Guinea',
    Filipinas: 'Philippines',
    Pakistán: 'Pakistan',
    Polonia: 'Poland',
    'San Pedro y Miquelón': 'St. Pierre & Miquelon',
    'Territorios Palestinos': 'Palestinian Territories',
    Palaos: 'Palau',
    Catar: 'Qatar',
    Reunión: 'Réunion',
    Rumanía: 'Romania',
    Rusia: 'Russia',
    Ruanda: 'Rwanda',
    'Arabia Saudí': 'Saudi Arabia',
    'Islas Salomón': 'Solomon Islands',
    Sudán: 'Sudan',
    Suecia: 'Sweden',
    Singapur: 'Singapore',
    'Santa Elena': 'St. Helena',
    Eslovenia: 'Slovenia',
    'Svalbard y Jan Mayen': 'Svalbard & Jan Mayen',
    Eslovaquia: 'Slovakia',
    'Sierra Leona': 'Sierra Leone',
    Surinam: 'Suriname',
    'Sudán del Sur': 'South Sudan',
    'Santo Tomé y Príncipe': 'São Tomé & Príncipe',
    Siria: 'Syria',
    Esuatini: 'Eswatini',
    'Tristán de Acuña': 'Tristan da Cunha',
    'Islas Turcas y Caicos': 'Turks & Caicos Islands',
    Tailandia: 'Thailand',
    Tayikistán: 'Tajikistan',
    Turkmenistán: 'Turkmenistan',
    Túnez: 'Tunisia',
    Turquía: 'Türkiye',
    'Trinidad y Tobago': 'Trinidad & Tobago',
    Taiwán: 'Taiwan',
    Ucrania: 'Ukraine',
    'Estados Unidos': 'United States',
    Uzbekistán: 'Uzbekistan',
    'Ciudad del Vaticano': 'Vatican City',
    'San Vicente y las Granadinas': 'St. Vincent & Grenadines',
    'Islas Vírgenes Británicas': 'British Virgin Islands',
    'Islas Vírgenes de EE. UU.': 'U.S. Virgin Islands',
    'Wallis y Futuna': 'Wallis & Futuna',
    Sudáfrica: 'South Africa',
    Zimbabue: 'Zimbabwe',
    ', con': ', with',
    '· Moneda:': '· Currency:',
    'BooklyPro · Tu tiempo, bien elegido': 'BooklyPro · Your time, well chosen',
    'El horario del empleado debe estar dentro del horario del negocio:':
      'The employee schedule must fall within business hours:',
    'Elige hoy o una fecha posterior en': 'Choose today or a later date in',
    'de 5 estrellas': 'out of 5 stars',
    '¿Desactivar': 'Deactivate',
    'Hola. Tu cita de ejemplo para ': 'Hello. Your example appointment for ',
    '¿Desactivar {name}?': 'Deactivate {name}?',
    'El horario del empleado debe estar dentro del horario del negocio: {start}–{end}.':
      'The employee schedule must fall within business hours: {start}–{end}.',
    'Elige hoy o una fecha posterior en {zone}.':
      'Choose today or a later date in {zone}.',
    '{rating} de 5 estrellas': '{rating} out of 5 stars',
    '{count} reservas': '{count} bookings',
    '{count} minutos': '{count} minutes',
    'Página {page} de {total}': 'Page {page} of {total}',
    'Paso {step} de {total}': 'Step {step} of {total}',
    'Profesional de ejemplo {name}': 'Example professional {name}',
  },
  mount: '.header-inner, .dashboard-header',
};
(function () {
  'use strict';
  const config = window.NomadLocaleConfig;
  if (!config || window.NomadLanguage) return;
  const entries = Object.entries(config.dictionary || {});
  const normalize = (value) => value.replace(/\s+/g, ' ').trim();
  const dictionary = new Map(entries.map(([es, en]) => [normalize(es), en]));
  const templates = entries
    .filter(([es]) => /\{\w+\}/.test(es))
    .map(([es, en]) => {
      const names = [];
      const escaped = normalize(es)
        .split(/(\{\w+\})/)
        .map((part) => {
          if (/^\{\w+\}$/.test(part)) {
            names.push(part.slice(1, -1));
            return '(.+?)';
          }
          return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        })
        .join('');
      return { regex: new RegExp('^' + escaped + '$'), names, en };
    });
  const storageKey = 'viths-language';
  let language = 'es';
  try {
    language = localStorage.getItem(storageKey) === 'en' ? 'en' : 'es';
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const nativeErrors = new WeakSet();
  const skip =
    'script,style,textarea,input,code,pre,[translate="no"],[data-no-translate],[data-user-content],[data-language-switch]';
  let control;
  let scheduled = false;
  let observer;
  function translate(value) {
    if (typeof value !== 'string' || language === 'es' || !value.trim())
      return value;
    const key = normalize(value);
    let output = dictionary.get(key);
    if (output === undefined) {
      for (const rule of templates) {
        const match = key.match(rule.regex);
        if (!match) continue;
        output = rule.en.replace(
          /\{(\w+)\}/g,
          (_, name) => match[rule.names.indexOf(name) + 1] || '',
        );
        break;
      }
    }
    if (output === undefined && /\d/.test(key)) {
      const months = {
        ene: 'Jan',
        feb: 'Feb',
        mar: 'Mar',
        abr: 'Apr',
        may: 'May',
        jun: 'Jun',
        jul: 'Jul',
        ago: 'Aug',
        sep: 'Sep',
        oct: 'Oct',
        nov: 'Nov',
        dic: 'Dec',
        enero: 'January',
        febrero: 'February',
        marzo: 'March',
        abril: 'April',
        mayo: 'May',
        junio: 'June',
        julio: 'July',
        agosto: 'August',
        septiembre: 'September',
        octubre: 'October',
        noviembre: 'November',
        diciembre: 'December',
      };
      const changed = value
        .replace(
          /\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\b/g,
          (word) => months[word],
        )
        .replace(/a\.\s*m\./g, 'AM')
        .replace(/p\.\s*m\./g, 'PM');
      if (changed !== value) return changed;
    }
    if (output === undefined) return value;
    return value.match(/^\s*/)[0] + output + value.match(/\s*$/)[0];
  }
  function processText(node) {
    if (!node.parentElement || node.parentElement.closest(skip)) return;
    let record = originals.get(node);
    if (!record || node.nodeValue !== record.rendered) {
      record = {
        original: node.nodeValue || '',
        rendered: node.nodeValue || '',
      };
      originals.set(node, record);
    }
    const contextual = node.parentElement.getAttribute('data-i18n-en');
    const output =
      language === 'en' && contextual && record.original.trim()
        ? contextual
        : translate(record.original);
    if (node.nodeValue !== output) node.nodeValue = output;
    record.rendered = output;
  }
  function processAttributes(element) {
    if (
      element.closest(
        '[translate="no"],[data-no-translate],[data-user-content],[data-language-switch]',
      )
    )
      return;
    let record = attributes.get(element);
    if (!record) {
      record = {};
      attributes.set(element, record);
    }
    for (const attr of [
      'title',
      'aria-label',
      'placeholder',
      'alt',
      'data-label',
    ]) {
      const value = element.getAttribute(attr);
      if (value === null) continue;
      if (!record[attr] || value !== record[attr].rendered)
        record[attr] = { original: value, rendered: value };
      const output = translate(record[attr].original);
      if (value !== output) element.setAttribute(attr, output);
      record[attr].rendered = output;
    }
  }
  function mount() {
    const target = document.querySelector(config.mount || 'header');
    if (!target) return;
    if (!control || !control.isConnected) {
      control = document.createElement('div');
      control.className = 'nomad-lang';
      control.dataset.languageSwitch = '';
      control.setAttribute('role', 'group');
      control.setAttribute('aria-label', 'Idioma / Language');
      for (const [code, label] of [
        ['es', 'Español'],
        ['en', 'English'],
      ]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = code.toUpperCase();
        button.dataset.language = code;
        button.setAttribute('aria-label', label);
        button.addEventListener('click', () => setLanguage(code));
        control.append(button);
      }
      target.append(control);
    }
    control
      .querySelectorAll('button')
      .forEach((button) =>
        button.setAttribute(
          'aria-pressed',
          String(button.dataset.language === language),
        ),
      );
  }
  function observe() {
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [
        'title',
        'aria-label',
        'placeholder',
        'alt',
        'data-label',
      ],
    });
    observer.observe(document.head, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  }
  function apply() {
    if (!document.body) return;
    observer.disconnect();
    try {
      mount();
      // Preserve implicit select values before translating their visible labels.
      document
        .querySelectorAll('option:not([value])')
        .forEach((option) => option.setAttribute('value', option.textContent));
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
      );
      while (walker.nextNode()) processText(walker.currentNode);
      document
        .querySelectorAll(
          '[title],[aria-label],[placeholder],[alt],[data-label]',
        )
        .forEach(processAttributes);
      const title = document.querySelector('title');
      if (title?.firstChild) processText(title.firstChild);
      document.documentElement.lang = language;
      if (control)
        control
          .querySelectorAll('button')
          .forEach((button) =>
            button.setAttribute(
              'aria-pressed',
              String(button.dataset.language === language),
            ),
          );
    } finally {
      observe();
      scheduled = false;
    }
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(apply);
  }
  function setLanguage(value) {
    language = value === 'en' ? 'en' : 'es';
    document.querySelectorAll('input,textarea,select').forEach((field) => {
      if (nativeErrors.has(field)) {
        field.setCustomValidity('');
        nativeErrors.delete(field);
      }
    });
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      /* Storage may be unavailable in private browsing. */
    }
    document.documentElement.lang = language;
    apply();
    document.dispatchEvent(
      new CustomEvent('nomad:languagechange', { detail: { language } }),
    );
  }
  function start() {
    observer = new MutationObserver(schedule);
    window.NomadLanguage = {
      get language() {
        return language;
      },
      setLanguage,
      translate,
    };
    apply();
    document.addEventListener(
      'input',
      (event) => {
        if (nativeErrors.has(event.target)) {
          event.target.setCustomValidity('');
          nativeErrors.delete(event.target);
        }
      },
      true,
    );
    document.addEventListener(
      'invalid',
      (event) => {
        const field = event.target;
        if (
          language !== 'en' ||
          !('validity' in field) ||
          field.validity.customError
        )
          return;
        const state = field.validity;
        const message = state.valueMissing
          ? 'Please fill out this field.'
          : state.typeMismatch
            ? 'Please enter a valid value.'
            : state.patternMismatch
              ? 'Please use the requested format.'
              : state.tooShort
                ? 'This value is too short.'
                : state.rangeUnderflow
                  ? 'This value is below the allowed minimum.'
                  : state.rangeOverflow
                    ? 'This value exceeds the allowed maximum.'
                    : '';
        if (message) {
          field.setCustomValidity(message);
          nativeErrors.add(field);
        }
      },
      true,
    );
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
