import { motion } from 'framer-motion'
import { Cookie, Award } from 'lucide-react'

export default function Hero() {
  return (
    <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 md:top-40 left-0 md:left-10 w-24 md:w-32 h-24 md:h-32 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 md:bottom-20 right-0 md:right-10 w-32 md:w-48 h-32 md:h-48 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4 md:mb-6">
              <Award className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              <span className="text-primary font-medium text-sm md:text-base">Bakery Artesanal Bilbao</span>
            </div>
            
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-primary mb-4 md:mb-6 leading-tight">
              Kuki Cookie
              <span className="block text-xl md:text-3xl lg:text-4xl text-gray-600 mt-2">
                100% Sin Gluten Bilbao
              </span>
            </h1>
            
            <p className="text-sm md:text-lg text-gray-600 mb-6 md:mb-8 max-w-xl mx-auto lg:mx-0">
              Galletas artesanales elaboradas con ingredientes seleccionados. 
              Sin gluten, sin compromisos. Disfruta del sabor auténtico en cada mordida.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
              <a
                href="https://glovoapp.com/es/es/bilbao/stores/krookies-bilbao?utm_source=google&utm_medium=organic&utm_campaign=google_reserve_place_order_action"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glovo inline-flex items-center justify-center gap-2 text-sm md:text-lg px-4 md:px-6 py-2 md:py-3"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
                Pedir en Glovo
              </a>
              
              <a
                href="#menu"
                className="btn-primary inline-flex items-center justify-center gap-2 text-sm md:text-lg px-4 md:px-6 py-2 md:py-3"
              >
                <Cookie className="w-4 h-4 md:w-5 md:h-5" />
                Ver Menú
              </a>
            </div>
          </motion.div>
          
          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative frame with elegant layers */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 rounded-3xl transform rotate-2"></div>
              <div className="absolute inset-4 bg-gradient-to-t from-primary/5 to-transparent rounded-3xl"></div>
              
              {/* Main container */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-cream"></div>
                
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary/5 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-accent/5 to-transparent"></div>
                
                {/* Cookie image with elegant presentation */}
                <div className="relative aspect-square flex items-center justify-center p-6 md:p-10">
                  <div className="relative w-full max-w-[280px]">
                    <img 
                      src="/images/galleta2.png" 
                      alt="Galletas artesanales Kuki Cookie 100% Sin Gluten"
                      className="w-full h-full object-contain drop-shadow-2xl"
                      style={{ 
                        filter: 'drop-shadow(0 20px 30px rgba(0,107,99,0.15))',
                        transform: 'scale(1.05)'
                      }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-xl"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}