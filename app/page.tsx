'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  category: string;
}

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export default function ItalianRestaurantLanding() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const menuItems: MenuItem[] = [
    {
      id: '1',
      name: 'מרגריטה קלאסית',
      price: '45₪',
      description: 'רוטב עגבניות, מוצרלה פרסקה, בזיליקום וזית איטלקי',
      image: '/api/placeholder/300/200',
      category: 'pizza'
    },
    {
      id: '2',
      name: 'פסטה קרבונרה',
      price: '52₪',
      description: 'ספגטי עם ביצים, פרמזן, פנצ\'טה ופלפל שחור',
      image: '/api/placeholder/300/200',
      category: 'pasta'
    },
    {
      id: '3',
      name: 'ריזוטו פטריות',
      price: '48₪',
      description: 'ריזוטו קרמי עם פטריות פורצ\'יני ותרופ',
      image: '/api/placeholder/300/200',
      category: 'risotto'
    },
    {
      id: '4',
      name: 'טירמיסו',
      price: '28₪',
      description: 'קינוח איטלקי קלאסי עם קפה וליקר',
      image: '/api/placeholder/300/200',
      category: 'dessert'
    }
  ];

  const galleryImages: GalleryImage[] = [
    { id: '1', src: '/api/placeholder/300/300', alt: 'פיצה טרייה מהתנור', category: 'food' },
    { id: '2', src: '/api/placeholder/300/300', alt: 'אטמוספרה במסעדה', category: 'atmosphere' },
    { id: '3', src: '/api/placeholder/300/300', alt: 'פסטה ביתית', category: 'food' },
    { id: '4', src: '/api/placeholder/300/300', alt: 'בר היין', category: 'atmosphere' },
    { id: '5', src: '/api/placeholder/300/300', alt: 'השף בעבודה', category: 'chef' },
    { id: '6', src: '/api/placeholder/300/300', alt: 'קינוחים איטלקיים', category: 'food' }
  ];

  const filteredImages = galleryFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === galleryFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-lg z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-red-600"
            >
              🍝 נונה ג'וליה
            </motion.div>
            <div className="hidden md:flex space-x-8 space-x-reverse">
              <a href="#home" className="text-gray-800 hover:text-red-600 transition-colors">בית</a>
              <a href="#menu" className="text-gray-800 hover:text-red-600 transition-colors">תפריט</a>
              <a href="#gallery" className="text-gray-800 hover:text-red-600 transition-colors">גלריה</a>
              <a href="#contact" className="text-gray-800 hover:text-red-600 transition-colors">צור קשר</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 min-h-screen flex items-center">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-right"
            >
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-red-600 via-orange-500 to-green-600 bg-clip-text text-transparent">
                  טעם
                </span>{' '}
                <span className="text-gray-800">
                  אמיתי
                </span>{' '}
                <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">
                  איטליה
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                מסעדה איטלקית אותנטית עם מתכונים מסורתיים שעוברים מדור לדור
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  הזמנת מקום
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-full font-semibold hover:bg-red-600 hover:text-white transition-all duration-300"
                >
                  צפה בתפריט
                </motion.button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/api/placeholder/600/500"
                  alt="מסעדה איטלקית"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">25+</div>
                  <div className="text-gray-600">שנות ניסיון</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-white/50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-800">
              התפריט שלנו
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              מנות מסורתיות איטלקיות הכנויות ברוח האותנטית של איטליה
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)}
              >
                <div className="relative h-48">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {item.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{item.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  {activeMenu === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-gray-200"
                    >
                      <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors">
                        הוסף להזמנה
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-800">
              גלריית התמונות
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              הצצה לאטמוספרה החמה והמנות הטעימות במסעדה שלנו
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              {['all', 'food', 'atmosphere', 'chef'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setGalleryFilter(filter)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    galleryFilter === filter
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-red-50 border border-gray-200'
                  }`}
                >
                  {filter === 'all' ? 'הכל' : 
                   filter === 'food' ? 'אוכל' :
                   filter === 'atmosphere' ? 'אטמוספרה' : 'השף'}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">{image.alt}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-red-600 to-orange-500">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                בואו לבקר אותנו
              </h2>
              <p className="text-xl mb-8 text-red-100">
                חווית קולינרית איטלקית אותנטית מחכה לכם
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    📍
                  </div>
                  <div>
                    <div className="font-semibold">כתובת</div>
                    <div className="text-red-100">רחוב הארבעה 15, תל אביב</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    📞
                  </div>
                  <div>
                    <div className="font-semibold">טלפון</div>
                    <div className="text-red-100">03-1234567</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    🕐
                  </div>
                  <div>
                    <div className="font-semibold">שעות פתיחה</div>
                    <div className="text-red-100">ראשון-חמישי: 17:00-23:00<br />שישי-שבת: 12:00-00:00</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl p-8 shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-800">הזמנת מקום</h3>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="שם מלא"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="טלפון"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    className="px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:outline-none transition-colors"
                  />
                  <input
                    type="time"
                    className="px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:outline-none transition-colors">
                    <option>מספר אורחים</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5+">5+</option>
                  </select>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  שלח הזמנה
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-red-400">🍝 נונה ג'וליה</h3>
              <p className="text-gray-400">
                מסעדה איטלקית אותנטית הממוקמת בלב תל אביב, המגישה טעמים מסורתיים של איטליה.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">קישורים מהירים</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-red-400 transition-colors">בית</a></li>
                <li><a href="#menu" className="hover:text-red-400 transition-colors">תפריט</a></li>
                <li><a href="#gallery" className="hover:text-red-400 transition-colors">גלריה</a></li>
                <li><a href="#contact" className="hover:text-red-400 transition-colors">צור קשר</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">עקבו אחרינו</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                  📘
                </a>
                <a href="#" className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                  📷
                </a>
                <a href="#" className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                  🐦
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 נונה ג'וליא. כל הזכויות שמורות.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
