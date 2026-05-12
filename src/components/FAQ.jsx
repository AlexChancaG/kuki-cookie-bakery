import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: '¿Todas vuestras galletas son sin gluten?',
      answer: 'Sí, el 100% de nuestros productos están elaborados sin gluten. Nuestro obrador está certificado y seguimos protocolos estrictos para evitar cualquier contaminación cruzada.'
    },
    {
      question: '¿Tenéis certificación para celíacos?',
      answer: 'Sí, todas nuestras galletas están certificadas como productos sin gluten. Cumplimos con la normativa europea que establece un máximo de 20mg/kg de gluten para considerar un producto "sin gluten".'
    },
    {
      question: '¿Hacéis envíos a domicilio?',
      answer: 'Sí, realizamos envíos dentro de Bilbao y comarca. Para pedidos fuera de Bilbao, consúltanos disponibilidad. También puedes pedir a través de Glovo para entrega rápida.'
    },
    {
      question: '¿Cuál es el pedido mínimo para envíos?',
      answer: 'El pedido mínimo para envíos es de 15€. Los envíos en Bilbao se realizan en 24-48 horas. Para eventos especiales, recomendamos pedir con al menos 48 horas de anticipación.'
    },
    {
      question: '¿Qué ingredientes utilizáis?',
      answer: 'Utilizamos ingredientes de alta calidad: harina de arroz, almendra, cacao puro, vainilla natural y otros ingredientes seleccionados. No usamos conservantes ni colorantes artificiales.'
    },
    {
      question: '¿Se pueden hacer pedidos personalizados para eventos?',
      answer: '¡Por supuesto! Contamos con servicio de pedidos personalizados para bodas, comuniones, cumpleaños y eventos corporativos. Contacta con nosotros para discutir tu idea.'
    }
  ]

  return (
    <section id="faq" className="py-16 md:py-24 px-4 floral-bg">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium uppercase tracking-wider text-sm">Preguntas Frecuentes</span>
          <h2 className="section-title mt-2">FAQ</h2>
          <p className="text-gray-600 mt-4 text-sm md:text-base">
            Resolvemos tus dudas sobre nuestros productos y servicios.
          </p>
        </motion.div>

        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-4 md:px-6 py-4 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-medium text-gray-800 text-sm md:text-base">{faq.question}</span>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-primary transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 pt-2 text-gray-600 pl-14">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}