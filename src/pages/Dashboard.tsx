import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import AssetList from '../components/AssetList';
import ScanPanel from '../components/ScanPanel';
import Chart from '../components/Chart';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'assets' | 'scan'>('overview');

  const stats = [
    {
      title: 'Actifs totaux',
      value: '1,247',
      change: '+12%',
      icon: '📦',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Scans aujourd\'hui',
      value: '342',
      change: '+8%',
      icon: '📱',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      title: 'Manquants',
      value: '23',
      change: '-5%',
      icon: '⚠️',
      color: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Taux de précision',
      value: '98.5%',
      change: '+0.3%',
      icon: '✅',
      color: 'from-green-500 to-green-600'
    }
  ];

  const chartData = [
    { month: 'Jan', value: 1200 },
    { month: 'Fév', value: 1150 },
    { month: 'Mar', value: 1180 },
    { month: 'Avr', value: 1220 },
    { month: 'Mai', value: 1240 },
    { month: 'Juin', value: 1247 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Section Hero avec animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Tableau de bord RFID
          </h1>
          <p className="text-lg text-gray-600">
            Gestion intelligente de votre inventaire en temps réel
          </p>
        </motion.div>

        {/* Navigation par onglets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-8 border-b border-gray-200"
        >
          {[
            { id: 'overview', label: 'Vue d\'ensemble' },
            { id: 'assets', label: 'Actifs' },
            { id: 'scan', label: 'Scanner' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 font-semibold transition-all duration-300 relative ${
                activeTab === tab.id
                  ? 'text-[#00AEEF]'
                  : 'text-gray-600 hover:text-[#002D62]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-[#00AEEF] rounded-t"
                  initial={false}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Contenu des onglets */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Cartes de statistiques */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <StatCard {...stat} />
                  </motion.div>
                ))}
              </div>

              {/* Graphiques et informations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h2 className="text-2xl font-bold text-[#002D62] mb-6">
                    Évolution de l'inventaire
                  </h2>
                  <Chart data={chartData} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h2 className="text-2xl font-bold text-[#002D62] mb-6">
                    Activité récente
                  </h2>
                  <div className="space-y-4">
                    {[
                      { action: 'Scan batch effectué', time: 'Il y a 5 min', count: '45 actifs' },
                      { action: 'Nouveau scan RFID', time: 'Il y a 12 min', count: '1 actif' },
                      { action: 'Synchronisation', time: 'Il y a 1h', count: '234 actifs' },
                      { action: 'Inventaire complet', time: 'Il y a 2h', count: '1247 actifs' }
                    ].map((activity, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div>
                          <p className="font-semibold text-gray-800">{activity.action}</p>
                          <p className="text-sm text-gray-500">{activity.time}</p>
                        </div>
                        <span className="px-3 py-1 bg-[#00AEEF] text-white rounded-full text-sm font-medium">
                          {activity.count}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* État de synchronisation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-gradient-to-r from-[#002D62] to-[#004080] rounded-2xl shadow-xl p-6 text-white"
              >
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Synchronisation active</h3>
                    <p className="text-blue-100">Connexion au serveur établie</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-3 h-3 bg-green-400 rounded-full"
                    />
                    <span className="font-semibold">En ligne</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {activeTab === 'assets' && (
            <AssetList />
          )}

          {activeTab === 'scan' && (
            <ScanPanel />
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
