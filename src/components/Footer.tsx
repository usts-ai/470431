import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const links = {
    produit: ['Fonctionnalités', 'Tarifs', 'Documentation', 'Support'],
    entreprise: ['À propos', 'Blog', 'Carrières', 'Contact'],
    légal: ['Mentions légales', 'Confidentialité', 'CGU', 'Cookies']
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'GitHub', icon: '💻', href: '#' },
    { name: 'Email', icon: '📧', href: '#' }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#002D62] to-[#003366] text-white mt-20">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Colonne 1 - Logo et description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00AEEF] to-cyan-400 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                RFID
              </div>
              <span className="text-lg font-bold">Gestion Inventaire</span>
            </div>
            <p className="text-blue-200 text-sm">
              Solution professionnelle de gestion d'inventaire par RFID pour entreprises modernes.
            </p>
          </motion.div>

          {/* Colonnes de liens */}
          {Object.entries(links).map(([category, items], colIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: colIndex * 0.1 }}
            >
              <h3 className="font-bold text-lg mb-4 capitalize">{category}</h3>
              <ul className="space-y-2">
                {items.map((item, index) => (
                  <li key={item}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#00AEEF' }}
                      className="text-blue-200 hover:text-[#00AEEF] text-sm transition-colors block"
                    >
                      {item}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Séparateur */}
        <div className="border-t border-blue-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-blue-200 text-sm"
            >
              © 2024 Gestion Inventaire RFID. Tous droits réservés.
            </motion.p>

            {/* Réseaux sociaux */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center text-xl hover:bg-[#00AEEF] transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
