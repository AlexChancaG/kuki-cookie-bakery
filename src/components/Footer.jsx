import { motion } from 'framer-motion'
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white py-12 md:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="inline-block mb-4">
              <img 
                src="/images/logo.png" 
                alt="Kuki Cookie" 
                className="h-14 md:h-16 w-auto"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </div>
            <p className="text-white/80 mb-6 max-w-md text-sm md:text-base">
              Galletas artesanales 100% sin gluten en Bilbao. 
              Disfruta del sabor auténtico sin preocupaciones.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#obrador" className="text-white/80 hover:text-white transition-colors text-sm md:text-base">Nosotros</a></li>
              <li><a href="#menu" className="text-white/80 hover:text-white transition-colors text-sm md:text-base">Menú</a></li>
              <li><a href="#localizacion" className="text-white/80 hover:text-white transition-colors text-sm md:text-base">Localización</a></li>
              <li><a href="#faq" className="text-white/80 hover:text-white transition-colors text-sm md:text-base">FAQ</a></li>
              <li><a href="#contacto" className="text-white/80 hover:text-white transition-colors text-sm md:text-base">Contacto</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/80">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm md:text-base">Colón de Larreátegui K., 34<br />Bilbao</span>
              </li>
              <li className="flex items-center gap-3 text-white/80">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm md:text-base">681 127 130</span>
              </li>
              <li className="flex items-center gap-3 text-white/80">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>info@kukicookie.es</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/60">
            © {currentYear} Kuki Cookie Bakery. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}