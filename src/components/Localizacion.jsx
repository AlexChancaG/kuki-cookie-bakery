import { motion } from 'framer-motion'
import { MapPin, Clock, Phone } from 'lucide-react'

export default function Localizacion() {
  return (
    <section id="localizacion" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium uppercase tracking-wider">Visítanos</span>
          <h2 className="section-title mt-2">Dónde Estamos</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Te esperamos en nuestro local de Bilbao. Ven a probar nuestras galletas 
            artesanales 100% sin gluten.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-primary mb-2">Dirección</h3>
                <p className="text-gray-600 text-lg">
                  Colón de Larreátegui K., 34<br />
                  48009 Bilbao, Bizkaia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-primary mb-2">Horario</h3>
                <p className="text-gray-600 text-lg">
                  Lunes - Sábado: 11:00 - 20:00<br />
                  <span className="text-sm">Domingo: Cerrado</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-primary mb-2">Contacto</h3>
                <p className="text-gray-600 text-lg">
                  Tel: 681 127 130<br />
                  info@kukicookie.es
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-cream rounded-3xl p-4 sm:p-6 border-2 border-accent/20"
          >
            {/* Local image with elegant frame */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-accent/10 z-10 pointer-events-none"></div>
              <div className="aspect-[4/3] md:aspect-video">
                <img 
                  src="/images/local.png" 
                  alt="Kuki Cookie Bakery - Local en Bilbao"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Overlay with shop name */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-4 md:p-6">
                <p className="text-white font-serif text-lg md:text-xl text-center">
                  Kuki Cookie Bakery
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <a
                href="https://www.google.com/maps/place/Kuki+Cookie+Bakery+(100%25+GLUTEN+FREE)/@43.2640556,-2.937134,378m/data=!3m1!1e3!4m15!1m8!3m7!1s0xd4e4fd9c0ee688b:0x79af86d2c1ed9df4!2sC%2F+Colón+de+Larreátegui+K.,+34,+Abando,+48009+Bilbao,+Vizcaya!3b1!8m2!3d43.26403!4d-2.9340431!16s%2Fg%2F11bw448t4r!3m5!1s0xd4e4f59e2edd28d:0xd9aa0ec385ef304b!8m2!3d43.26403!4d-2.9340431!16s%2Fg%2F11lf3b9v61?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 text-center"
              >
                Abrir en Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}