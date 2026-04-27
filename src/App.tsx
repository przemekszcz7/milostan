/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  Facebook, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Camera, 
  Palette, 
  Coffee, 
  Leaf, 
  Cookie, 
  Star, 
  ChevronDown,
  X
} from "lucide-react";

const IMAGES = [
  "https://scontent-waw2-2.xx.fbcdn.net/v/t39.30808-6/480319359_661095266249382_3732404218927610071_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=2a1932&_nc_ohc=xgMiw119rwsQ7kNvwH9m5Nw&_nc_oc=AdrICMhM51BO33nSbKhqM2SVtRJiP9WuYD1_BuiyfqBfdowOG8-FAhka9AZsTaJJ6Do&_nc_zt=23&_nc_ht=scontent-waw2-2.xx&_nc_gid=Xv7HAqvHysKLH0tRiuRZgg&_nc_ss=7b2a8&oh=00_Af0s2MdpoRvgyoT3RMnZjPz-ZNce2yVs_zVl3MrQWe4HPQ&oe=69F4FFCA",
  "https://scontent-waw2-2.xx.fbcdn.net/v/t39.30808-6/678786946_966190642827201_6779035522143890922_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_ohc=Z36J74ZqgnkQ7kNvwFXNRiO&_nc_oc=Adq3fsL99kpMmR-Kp7WOEu6I7d5JSzYbf9V0Dm7QzEebOIPgSmIkEklKUa751gwNnXU&_nc_zt=23&_nc_ht=scontent-waw2-2.xx&_nc_gid=IEwtIQmUiIs7YPg8s_7jFQ&_nc_ss=7b2a8&oh=00_Af1sGKvsLY91aTWSXf267GIgGot3v07MckLb9KPxoD-iHg&oe=69F51A02",
  "https://scontent-waw2-2.xx.fbcdn.net/v/t39.30808-6/676660725_965351042911161_475174154159116297_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_ohc=FTXAojsBPScQ7kNvwGA8HGz&_nc_oc=Adp4PgNlWdMCYk1NPElgQ08l8DA8LGKZ-NFvO4pjJED3j277g-elSGv4XgktBpztvF0&_nc_zt=23&_nc_ht=scontent-waw2-2.xx&_nc_gid=pkv2blpEo1rygSgJq28SjA&_nc_ss=7b2a8&oh=00_Af2dJW_55ugY9xhq1R5tE1UsfaxWEshS5RLSuv53gFVGVg&oe=69F4F17E",
  "https://scontent-waw2-1.xx.fbcdn.net/v/t39.30808-6/675193898_964557479657184_5335233544177146553_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=13d280&_nc_ohc=IcZSmmEmpcUQ7kNvwGPlLqu&_nc_oc=AdpnByodlF9_YAq9J22jlLukFPeG130-1ThgzXpGfWtKuUH2SVbSnTeHdnrIt9MKRgI&_nc_zt=23&_nc_ht=scontent-waw2-1.xx&_nc_gid=OEN0Jwj4dIz_Pohs4wwEKw&_nc_ss=7b2a8&oh=00_Af0HDDKHRzoLNXjW-hJZu116b61DGKpUkRvrmpENyrEBQw&oe=69F4EDD6",
  "https://scontent-waw2-1.xx.fbcdn.net/v/t39.30808-6/675562686_962188096560789_7897070534255923890_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_ohc=-jd9UKgEbXcQ7kNvwFFe3ke&_nc_oc=AdptfvCtXimf2O5Bgx-0SFdHntmKWR2_d969kWsqIAoKltsELjLyI49ZeIM-7T0SyYI&_nc_zt=23&_nc_ht=scontent-waw2-1.xx&_nc_gid=iKhOEOMHzdN1XMxojKtPvg&_nc_ss=7b2a8&oh=00_Af1fg5SHb77SebGM_aEHV5r7-HQIn_QS-qo2Gke8mOz2lQ&oe=69F4F5CA",
  "https://scontent-waw2-2.xx.fbcdn.net/v/t39.30808-6/671522621_960664360046496_8440064709923319093_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_ohc=LIWKxRDUPbwQ7kNvwFvEKID&_nc_oc=Adr3b5CWYKUuEfmgTh3iOajTheLxNRGLrfTlptqK5ma2an19t0U3W8wjmNEp3jwy_3I&_nc_zt=23&_nc_ht=scontent-waw2-2.xx&_nc_gid=pm9NlPQLBKXA1LQ_sykLyg&_nc_ss=7b2a8&oh=00_Af0z5iQ1AR_N4cbq8ApsaoL2f_itxn5m4MobkV8_1BQNLg&oe=69F5235B",
  "https://scontent-waw2-2.xx.fbcdn.net/v/t39.30808-6/675263573_961483196631279_7160612057932825846_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=13d280&_nc_ohc=_JhzD7wARB4Q7kNvwGZqrgx&_nc_oc=AdrVoJP7BO0yRwXLafXVF4d3eHba6Ft6wCXMaSr7DQO-FpQLBN5zn4IIcYYxqPR4oHk&_nc_zt=23&_nc_ht=scontent-waw2-2.xx&_nc_gid=OVnoyaGRZJ9c2gsk_bJvyQ&_nc_ss=7b2a8&oh=00_Af3WZWS4ctOmQTpJeRJFbbs03i90Sw6j3o7x66tMDh_RtQ&oe=69F4F6EA",
  "https://scontent-waw2-1.xx.fbcdn.net/v/t39.30808-6/650337770_936566852456247_1473691147962995148_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=13d280&_nc_ohc=fIwRrhirPDcQ7kNvwFP9hNR&_nc_oc=AdpWlM1uG2uP_MUJn6g0iJarnyaxiEDrkRUs7Wy_9Mn-boqkpDPEHohflYnLKwtaF5g&_nc_zt=23&_nc_ht=scontent-waw2-1.xx&_nc_gid=E81mpPGzELF66zYcjJdOzQ&_nc_ss=7b2a8&oh=00_Af2RNzMQehY_nxgNiFWlyB28ddkI1Qfq_TchA6DHDDDaKQ&oe=69F509C2",
  "https://scontent-waw2-1.xx.fbcdn.net/v/t39.30808-6/615426834_884179557694977_8071831347458412101_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_ohc=eDLq_VLMQkAQ7kNvwEJ9iPH&_nc_oc=AdpLFqSUBXTANTb4Kb_ImJpHOqWe4pq4yuuJf8Iw7CtWL1XlAQ4okZY3FWtQiS7ZwVQ&_nc_zt=23&_nc_ht=scontent-waw2-1.xx&_nc_gid=d7ob8H24egVCfz-4jDSKjQ&_nc_ss=7b2a8&oh=00_Af0qnsR-VvPCkLiJyB4EqppStMO36LUsfBAqxwFq8argzg&oe=69F5041B",
  "https://scontent-waw2-1.xx.fbcdn.net/v/t39.30808-6/672081753_960664356713163_7107250598174561776_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=13d280&_nc_ohc=-leXnckfScUQ7kNvwGl0nCD&_nc_oc=Adou5fC7XNy5JXGvkCEqeA5zY5SxCEpFERjpnMrBLh_E0-KA9k8ICsPIVClQO4Ehw40&_nc_zt=23&_nc_ht=scontent-waw2-1.xx&_nc_gid=6DCmNT9KNXmgq6i_eg1Uaw&_nc_ss=7b2a8&oh=00_Af1wNa4eTGdKq1udDB-kkskBm5drY46jIhkZ5-2vzXSeyA&oe=69F4FC07"
];

const SOCIALS = {
  instagram: "https://www.instagram.com/kawiarnia.milostan?fbclid=IwY2xjawRcEyNleHRuA2FlbQIxMABicmlkETB5d3Y2MmhEMUl0UW55WElDc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHvRbO0EzL7xI007IpQX-gu33Tv2Sc20H6WZhYJlkit2sURkTF-0zPaAlpZ66_aem_kvHwsHe_P5HvdCcXlxompQ",
  facebook: "https://www.facebook.com/profile.php?id=100083088233157",
  reviews: "https://www.facebook.com/profile.php?id=100083088233157&sk=reviews"
};

export default function App() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "backOut" }
  };

  const stagger = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.15 }
  };

  const floating = {
    animate: { y: [0, -15, 0] },
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  };

  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-cafe-blue-soft selection:text-cafe-brown-dark">
      {/* Modal / Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-cafe-brown-dark/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full h-[80vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImg} 
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
                alt="Zoomed view"
              />
              <button 
                onClick={() => setSelectedImg(null)}
                className="absolute -top-12 right-0 bg-white/10 hover:bg-white/20 p-2 rounded-full text-white transition-colors"
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center py-6 px-8 md:px-16 bg-white/40 backdrop-blur-md border-b border-cafe-blue-soft/30">
        <div className="text-3xl font-cutesy font-bold tracking-tight text-cafe-brown-dark">
          Miłostan ☕
        </div>
        <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.2em] font-bold text-cafe-brown-soft">
          <a href="#o-nas" className="hover:text-cafe-blue-accent transition-colors">O nas</a>
          <a href="#galeria" className="hover:text-cafe-blue-accent transition-colors">Galeria</a>
          <a href="#wydarzenia" className="hover:text-cafe-blue-accent transition-colors">Wydarzenia</a>
          <a href="#kontakt" className="hover:text-cafe-blue-accent transition-colors">Kontakt</a>
        </div>
        <div className="flex gap-3">
          <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bubble-card !rounded-2xl hover:bg-cafe-blue-soft/40 transition-all text-cafe-brown-dark">
            <Instagram size={20} />
          </a>
          <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" className="p-3 bubble-card !rounded-2xl hover:bg-cafe-blue-soft/40 transition-all text-cafe-brown-dark">
            <Facebook size={20} />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-28 pb-12">
        {/* Decorative Floating Elements */}
        <motion.div {...floating} className="absolute top-[20%] left-[10%] w-32 h-32 bg-cafe-blue-soft/20 rounded-full blur-3xl" />
        <motion.div {...floating} transition={{ ...floating.transition, delay: 1 }} className="absolute bottom-[20%] right-[10%] w-48 h-48 bg-cafe-brown-soft/10 rounded-full blur-3xl" />
        
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES[0]} 
            alt="Atmosfera Miłostan" 
            className="w-full h-full object-cover opacity-10 blur-[1px]" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-cafe-cream via-transparent to-cafe-blue-soft/20"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "backOut" }}
          className="z-10 bg-white/30 p-8 md:p-12 rounded-[3.5rem] md:rounded-[5rem] backdrop-blur-sm border-4 md:border-8 border-white max-w-full"
        >
          <div className="flex justify-center gap-2 mb-4 md:mb-6">
            <Star className="text-cafe-blue-accent fill-cafe-blue-accent" size={14} />
            <Star className="text-cafe-blue-accent fill-cafe-blue-accent" size={14} />
            <Star className="text-cafe-blue-accent fill-cafe-blue-accent" size={14} />
          </div>
          <h1 className="text-6xl sm:text-7xl md:text-[10rem] font-cutesy font-bold mb-4 tracking-tighter text-cafe-brown-dark leading-[0.9] md:leading-[0.8]">
            Miłostan
          </h1>
          <p className="max-w-xl mx-auto text-lg md:text-2xl font-medium leading-relaxed mb-8 md:mb-10 text-cafe-brown-soft">
            Magia kawy, relaks i błogostan ✨<br className="hidden sm:block" />
            Ciastka, matcha i przytulny kąt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center items-center">
            <a 
              href="#kontakt" 
              className="btn-bubble w-full sm:w-auto bg-cafe-brown-dark text-cafe-cream hover:bg-cafe-brown-soft"
            >
              Odwiedź nas 🧁
            </a>
            <a 
              href={SOCIALS.reviews} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-bubble w-full sm:w-auto bg-cafe-blue-soft text-cafe-brown-dark hover:bg-cafe-blue-accent"
            >
              Opinie Gości
            </a>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8"
        >
          <ChevronDown size={32} className="text-cafe-blue-accent" />
        </motion.div>
      </header>

      {/* About Section */}
      <section id="o-nas" className="section-padding grid lg:grid-cols-2 gap-20 items-center overflow-hidden">
        <motion.div {...fadeIn}>
          <div className="mb-8 flex gap-4 text-cafe-blue-accent">
            <Coffee size={32} />
            <Cookie size={32} />
            <Leaf size={32} />
          </div>
          <h2 className="text-6xl md:text-7xl font-cutesy mb-8 text-cafe-brown-dark leading-tight">
            Magiczne miejsce w sercu Zabrza...
          </h2>
          <div className="space-y-8 text-xl font-medium leading-relaxed text-cafe-brown-soft">
            <p>
              W Miłostanie wierzymy, że każda chwila zasługuje na oprawę pełną ciepła. To przestrzeń, w której aromat świeżej kawy miesza się ze śmiechem i relaksem.
            </p>
            <p>
              Nasze pastelowe wnętrza i przytulny klimat skradły serca wielu fotografów. Zapraszamy do organizowania sesji zdjęciowych oraz warsztatów w otoczeniu pełnym inspiracji!
            </p>
          </div>
        </motion.div>
        
        <motion.div 
          {...fadeIn}
          className="relative px-4"
        >
          <div className="absolute -inset-4 bg-cafe-blue-soft/30 rounded-[4rem] rotate-3 -z-10" />
          <img 
            src={IMAGES[1]} 
            alt="Miłostan Wnętrze" 
            className="rounded-[3.5rem] shadow-2xl border-8 border-white w-full h-[550px] object-cover"
            referrerPolicy="no-referrer"
          />
          <motion.div 
            {...floating}
            className="absolute -bottom-10 -right-4 md:-right-10 p-10 bubble-card max-w-[320px] bg-white border-cafe-blue-soft"
          >
            <p className="text-lg font-bold text-cafe-brown-dark">
              "Najsłodszy zakątek w mieście. Matcha to mistrzostwo świata! 🍵✨"
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="wydarzenia" className="bg-cafe-latte section-padding rounded-[5rem] mx-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest font-black text-cafe-blue-accent mb-2 block">Możliwości</span>
            <h2 className="text-6xl font-cutesy text-cafe-brown-dark italic">Więcej niż kawiarnia</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div {...fadeIn} className="bubble-card p-12 bg-white hover:border-cafe-blue-accent transition-colors group">
              <div className="w-20 h-20 bg-cafe-blue-soft/20 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Camera className="text-cafe-blue-accent" size={40} />
              </div>
              <h3 className="text-3xl font-cutesy mb-4 text-cafe-brown-dark">Sesje Zdjęciowe 📸</h3>
              <p className="text-lg text-cafe-brown-soft leading-relaxed">
                Nasz klimat przyciąga fotografów z całego regionu. Jesteśmy otwarci na Twoje projekty – profesjonalne sesje, lookbooki czy amatorskie kadry. Warunki ustalimy przy pysznej kawie!
              </p>
            </motion.div>
            
            <motion.div {...fadeIn} className="bubble-card p-12 bg-white hover:border-cafe-blue-accent transition-colors group">
              <div className="w-20 h-20 bg-cafe-blue-soft/20 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Palette className="text-cafe-blue-accent" size={40} />
              </div>
              <h3 className="text-3xl font-cutesy mb-4 text-cafe-brown-dark">Warsztaty 🎨</h3>
              <p className="text-lg text-cafe-brown-soft leading-relaxed">
                Ceramika, plecenie wianków, a może kurs malowania? Organizujemy warsztaty w tygodniu i w weekendy. Sprawdź nasze social media po aktualne terminy lub zaproponuj własne wydarzenie!
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="galeria" className="section-padding">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-7xl font-cutesy text-cafe-brown-dark">Migawki Błogostanu</h2>
            <p className="text-cafe-brown-soft font-bold uppercase tracking-widest text-xs mt-2">Śledź nas na Instagramie</p>
          </div>
          <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="btn-bubble bg-white border-2 border-cafe-blue-soft text-cafe-brown-dark hover:bg-cafe-blue-soft">
            Wpadnij na Insta 🍭
          </a>
        </div>
        
        <motion.div 
          variants={stagger}
          initial="initial"
          whileInView="whileInView"
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {IMAGES.slice(2).map((src, i) => (
            <motion.div 
              key={i}
              variants={fadeIn}
              className="relative group aspect-square rounded-[3rem] overflow-hidden border-8 border-white shadow-xl cursor-zoom-in"
              onClick={() => setSelectedImg(src)}
            >
              <img 
                src={src} 
                alt={`Photo ${i}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-cafe-blue-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white p-4 rounded-full shadow-lg">
                  <Instagram className="text-cafe-blue-accent" size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="section-padding">
        <div className="bg-white rounded-[3rem] md:rounded-[6rem] p-8 md:p-20 shadow-2xl border-b-[12px] md:border-b-[16px] border-cafe-blue-soft grid lg:grid-cols-2 gap-12 md:gap-16 relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-cafe-blue-soft/20 rounded-full blur-3xl opacity-60 pointer-events-none" />
          
          <motion.div {...fadeIn}>
            <h2 className="text-5xl md:text-7xl font-cutesy text-cafe-brown-dark mb-10 md:mb-12">Zapraszamy! 🍪</h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6 md:gap-8">
              <div className="flex gap-4 md:gap-6 items-center group">
                <div className="p-4 md:p-5 bubble-card bg-cafe-blue-soft/20 group-hover:bg-cafe-blue-soft transition-colors">
                  <MapPin size={24} className="text-cafe-brown-dark md:w-7 md:h-7" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-black text-cafe-blue-accent">Adres</h4>
                  <p className="text-lg md:text-xl font-bold text-cafe-brown-soft">ul. Wolności 235a<br/>41-800 Zabrze</p>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6 items-center group">
                <div className="p-4 md:p-5 bubble-card bg-cafe-blue-soft/20 group-hover:bg-cafe-blue-soft transition-colors">
                  <Clock size={24} className="text-cafe-brown-dark md:w-7 md:h-7" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-black text-cafe-blue-accent">Godziny</h4>
                  <p className="text-lg md:text-xl font-bold text-cafe-brown-soft italic">Codziennie od 10 do 19</p>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6 items-center group">
                <div className="p-4 md:p-5 bubble-card bg-cafe-blue-soft/20 group-hover:bg-cafe-blue-soft transition-colors">
                  <Phone size={24} className="text-cafe-brown-dark md:w-7 md:h-7" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-black text-cafe-blue-accent">Zadzwoń</h4>
                  <a href="tel:+48730600986" className="text-xl md:text-2xl font-black text-cafe-brown-dark hover:text-cafe-blue-accent">730 600 986</a>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6 items-center group">
                <div className="p-4 md:p-5 bubble-card bg-cafe-blue-soft/20 group-hover:bg-cafe-blue-soft transition-colors text-cafe-brown-dark">
                  <Mail size={24} className="text-cafe-brown-dark md:w-7 md:h-7" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-black text-cafe-blue-accent">Napisz</h4>
                  <a href="mailto:milostan.zabrze@gmail.com" className="text-lg md:text-xl font-bold text-cafe-brown-dark hover:text-cafe-blue-accent break-all">milostan.zabrze@gmail.com</a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            {...fadeIn}
            className="w-full min-h-[350px] md:min-h-[400px] rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-inner border-4 md:border-8 border-cafe-latte relative group"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2548.2186706452812!2d18.775035912591985!3d50.306511197597985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47113213a3ec5667%3A0x951226e4fd38d9e6!2sWolno%C5%9Bci%20235a%2C%2041-800%20Zabrze!5e0!3m2!1spl!2spl!4v1777284038065!5m2!1spl!2spl" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:scale-105 transition-transform duration-[2s]"
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cafe-brown-dark text-cafe-cream px-8 py-24 md:px-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-6">
            <h2 className="text-8xl font-cutesy font-bold tracking-tighter italic text-cafe-blue-soft leading-[0.7]">Miłostan</h2>
            <p className="text-lg opacity-60 font-medium">Błogostan w sercu Zabrza • Wolności 235a</p>
            <div className="flex gap-4">
              <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="p-5 bubble-card bg-white text-cafe-brown-dark hover:bg-cafe-blue-soft transition-all">
                <Instagram size={28} />
              </a>
              <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" className="p-5 bubble-card bg-white text-cafe-brown-dark hover:bg-cafe-blue-soft transition-all">
                <Facebook size={28} />
              </a>
            </div>
          </div>
          
          <div className="bg-white/10 p-12 rounded-[4rem] backdrop-blur-md border border-white/10">
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] mb-6 text-cafe-blue-soft">Dołącz do nas</h4>
            <p className="text-2xl font-cutesy opacity-90 leading-relaxed">
              Jesteśmy otwarci na wszelkie propozycje współpracy, sesje zdjęciowe i kreatywne warsztaty. <br/>
              Chodźcie posiedzieć! ✨🍰
            </p>
          </div>
        </div>
        
        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6 opacity-30 text-[10px] uppercase tracking-[0.4em] font-bold">
          <p>© 2026 Kawiarnia Miłostan</p>
        </div>
      </footer>
    </div>
  );
}


