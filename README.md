# Kuki Cookie Bakery - Landing Page

## ✅ Formulario de Contacto Configurado

El formulario está preparado para funcionar con **Formspree** (servicio gratuito).

### Pasos para activar el formulario (2 minutos):

1. **Ve a https://formspree.io y regístrate** con tu email `alexchanca99@gmail.com`

2. **Crea un nuevo formulario:**
   - Click en "New Form"
   - Nombre: "Kuki Cookie Contacto"
   - Click en "Create Form"

3. **Copia la URL** que te da Formspree (algo como `https://formspree.io/f/xyzabcde`)

4. **Edita el archivo** `src/components/Contacto.jsx` y cambia esta línea:
   ```javascript
   const FORMSPREE_URL = "https://formspree.io/f/TU_FORMULARIO_ID"
   ```
   Reemplazando `TU_FORMULARIO_ID` por el código que te dio Formspree.

5. **¡Listo!** El formulario enviará los mensajes a `alexchanca99@gmail.com`

---

### Características del formulario:
- ✅ Envío real de emails
- ✅ Estados de carga (loading)
- ✅ Mensajes de error
- ✅ Confirmación de éxito
- ✅ Sin necesidad de backend

### Límites gratuitos de Formspree:
- 50 emails/mes gratis
- Notificaciones en tiempo real
- Historial de envíos

---

### Para desarrollo local:
```bash
npm install
npm run dev
```

La web estará disponible en: http://localhost:5173/