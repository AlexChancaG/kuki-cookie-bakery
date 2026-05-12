import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, User, MessageCircle } from 'lucide-react'

// =====================================================
// CONFIGURACIÓN DEL FORMULARIO - FORMSPREE
// =====================================================
// Para activar el formulario:
// 1. Regístrate gratis en https://formspree.io
// 2. Crea un nuevo formulario y usa el endpoint que te den
// 3. Configura la variable de entorno VITE_FORMSPREE_URL en Vercel
//
// Ejemplo: "https://formspree.io/f/xxxxxxxx"
const FORMSPREE_URL = import.meta.env.VITE_FORMSPREE_URL || "https://formspree.io/f/xaqagkne"
// =====================================================

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          email: formData.email,
          mensaje: formData.mensaje
        })
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({ nombre: '', email: '', mensaje: '' })
      } else {
        setError('Error al enviar el mensaje. Por favor, inténtalo de nuevo.')
      }
    } catch (err) {
      setError('Error de conexión. Por favor, inténtalo de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contacto" className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-accent font-medium uppercase tracking-wider text-sm">Escríbenos</span>
          <h2 className="section-title mt-2">Contacto</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            ¿Tienes alguna pregunta o quieres hacer un pedido especial? 
            Estamos aquí para ayudarte.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-boutique"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 md:py-12"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Send className="w-8 h-8 md:w-10 md:h-10 text-green-600" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-primary mb-2">¡Mensaje Enviado!</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  Gracias por contactar con nosotros. Te responderemos lo antes posible.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 md:mt-6 text-primary text-sm hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                {/* Nombre */}
                <div>
                  <label htmlFor="nombre" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Nombre
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 md:pl-12 pr-4 py-3 md:py-4 border-2 border-gray-200 rounded-2xl focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                      placeholder="Tu nombre"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 md:pl-12 pr-4 py-3 md:py-4 border-2 border-gray-200 rounded-2xl focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                {/* Mensaje */}
                <div>
                  <label htmlFor="mensaje" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Mensaje
                  </label>
                  <div className="relative">
                    <MessageCircle className="absolute left-3 md:left-4 top-4 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full pl-10 md:pl-12 pr-4 py-3 md:py-4 border-2 border-gray-200 rounded-2xl focus:border-primary focus:outline-none transition-colors resize-none text-sm md:text-base"
                      placeholder="¿En qué podemos ayudarte?"
                    />
                  </div>
                </div>

                {/* Error message */}
                {error && (
                  <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full btn-primary flex items-center justify-center gap-2 text-lg ${
                    isLoading ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Mensaje
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}