import { motion } from 'framer-motion'
import { Shield, CheckCircle, Award, Leaf } from 'lucide-react'

export default function Obrador() {
  const features = [
    {
      icon: Shield,
      title: 'Certificado Sin Gluten',
      description: 'Todas nuestras galletas están certificadas 100% libres de gluten. Cumplimos con la normativa europea más estricta.'
    },
    {
      icon: CheckCircle,
      title: 'Cero Contaminación Cruzada',
      description: 'Proceso de producción aislado en obrador dedicado. Utensilios exclusivos y limpieza extrema entre elaboraciones.'
    },
    {
      icon: Leaf,
      title: 'Ingredientes Naturaless',
      description: 'Sin conservantes ni aditivos. Solo ingredientes naturales seleccionados: mantequilla, azúcar, harina sin gluten y cacao puro.'
    }
  ]

  return (
    <section id="obrador" className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-accent font-medium uppercase tracking-wider text-sm">Seguridad Alimentaria</span>
          <h2 className="section-title mt-2">Obrador Seguro</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            En Kuki Cookie priorizamos la salud de nuestros clientes. Nuestro obrador cumple 
            con los más altos estándares de seguridad alimentaria.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-boutique text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-primary mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Badge de certificación */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-3xl">
            <Shield className="w-6 h-6" />
            <span className="font-semibold text-lg">100% Sin Gluten y Cero Contaminación Cruzada</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}