import { motion } from 'framer-motion'
import { Gift, Star } from 'lucide-react'

export default function Menu() {
  const products = [
    {
      image: '/images/galleta1.png',
      title: 'Galleta Clásica Artesanal',
      description: 'Nuestra galleta insignia. Elaborada con una base de mantequilla premium y una textura crujiente por fuera pero suave por dentro. Cada pieza se hornea artesanalmente para lograr el equilibrio perfecto entre dulzor y sabor a mantequilla.',
      price: 'Desde 3,50€',
      badge: 'Más Vendida',
      features: ['100% Sin Gluten', 'Mantequilla premium', 'Textura artesanal']
    },
    {
      image: '/images/galleta_mitad.png',
      title: 'Galleta Rellena de Chocolate',
      description: 'Dos galletas unite por un generoso relleno de chocolate negro artesanal. El contraste entre la galleta crujiente y el relleno cremoso crea una experiencia única. Ideal para los amantes del chocolate.',
      price: 'Desde 4,50€',
      badge: 'Recomendada',
      features: ['Relleno generoso', 'Chocolate negro 70%', 'Perfecta para regalar']
    },
    {
      image: '/images/galeta_choco.png',
      title: 'Galleta con Chunks de Chocolate',
      description: 'Galleta cargada de trozos de chocolate negro de alta calidad. Cada mordida revela pedazos de chocolate fundido que aportan intensidad y carácter. Para los que buscan más chocolate en cada bocado.',
      price: 'Desde 4,00€',
      badge: null,
      features: ['Chunks de chocolate', 'Intensa y deliciosa', 'Para auténticos']
    }
  ]

  return (
    <section id="menu" className="py-16 md:py-24 px-4 floral-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-accent font-medium uppercase tracking-wider text-sm">Nuestra Selección</span>
          <h2 className="section-title mt-2">Menú</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Descubre nuestra variedad de galletas artesanales. Cada pieza elaborada con 
            dedicación y los mejores ingredientes 100% sin gluten.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-boutique group hover:scale-[1.02] transition-all duration-300 flex flex-col relative"
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                </div>
              )}
              
              {/* Product image - improved presentation */}
              <div className="relative aspect-square mb-4 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-b from-white via-cream to-white rounded-3xl"></div>
                <div className="absolute inset-2 bg-white rounded-2xl shadow-inner"></div>
                <div className="relative z-10 w-full h-full flex items-center justify-center p-3 md:p-6">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-xl"
                    style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
                  />
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 flex flex-col">
                <h3 className="font-serif text-xl md:text-2xl text-primary mb-2">{product.title}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-1">{product.description}</p>
                
                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature, i) => (
                    <span key={i} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
                
                {/* Price */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                  <span className="text-accent font-bold text-lg">{product.price}</span>
                  <button className="text-primary text-sm font-medium hover:underline">
                    Ver opciones →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA adicional */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a href="#contacto" className="btn-primary inline-flex items-center gap-2">
            <Gift className="w-5 h-5" />
            Pedido Personalizado
          </a>
        </motion.div>
      </div>
    </section>
  )
}