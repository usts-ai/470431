import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Asset {
  id: string;
  name: string;
  category: string;
  location: string;
  status: 'disponible' | 'en_utilisation' | 'maintenance';
  lastScan: string;
  rfidTag: string;
}

const AssetList: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const mockAssets: Asset[] = [
    { id: '1', name: 'Ordinateur portable Dell', category: 'Informatique', location: 'Bureau A12', status: 'disponible', lastScan: 'Il y a 2h', rfidTag: 'RFID-001234' },
    { id: '2', name: 'Imprimante HP LaserJet', category: 'Bureautique', location: 'Bureau B05', status: 'en_utilisation', lastScan: 'Il y a 5h', rfidTag: 'RFID-001235' },
    { id: '3', name: 'Tablette Samsung', category: 'Informatique', location: 'Entrepôt', status: 'disponible', lastScan: 'Il y a 1j', rfidTag: 'RFID-001236' },
    { id: '4', name: 'Projecteur Epson', category: 'Audiovisuel', location: 'Salle de réunion', status: 'maintenance', lastScan: 'Il y a 3j', rfidTag: 'RFID-001237' },
    { id: '5', name: 'Scanner Zebra TC22', category: 'Matériel RFID', location: 'Bureau A12', status: 'en_utilisation', lastScan: 'Il y a 30min', rfidTag: 'RFID-001238' },
    { id: '6', name: 'Chaise ergonomique', category: 'Mobilier', location: 'Bureau C03', status: 'disponible', lastScan: 'Il y a 4h', rfidTag: 'RFID-001239' },
    { id: '7', name: 'Serveur rack', category: 'Informatique', location: 'Datacenter', status: 'en_utilisation', lastScan: 'Il y a 1h', rfidTag: 'RFID-001240' },
    { id: '8', name: 'Écran 27 pouces', category: 'Informatique', location: 'Bureau A12', status: 'disponible', lastScan: 'Il y a 6h', rfidTag: 'RFID-001241' }
  ];

  const filteredAssets = mockAssets.filter(asset => {
    const matchesFilter = filter === 'all' || asset.status === filter;
    const matchesSearch = asset.name.toLowerCase().includes(search.toLowerCase()) ||
                         asset.category.toLowerCase().includes(search.toLowerCase()) ||
                         asset.location.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'disponible': return 'bg-green-100 text-green-700 border-green-300';
      case 'en_utilisation': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'maintenance': return 'bg-orange-100 text-orange-700 border-orange-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'disponible': return 'Disponible';
      case 'en_utilisation': return 'En utilisation';
      case 'maintenance': return 'Maintenance';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Barre de recherche et filtres */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Recherche */}
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un actif..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span>
            </div>
          </div>

          {/* Filtres */}
          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'all', label: 'Tous' },
              { id: 'disponible', label: 'Disponibles' },
              { id: 'en_utilisation', label: 'En utilisation' },
              { id: 'maintenance', label: 'Maintenance' }
            ].map((filterOption) => (
              <motion.button
                key={filterOption.id}
                onClick={() => setFilter(filterOption.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === filterOption.id
                    ? 'bg-[#002D62] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filterOption.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Liste des actifs */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-[#002D62]">
            Liste des actifs ({filteredAssets.length})
          </h2>
        </div>

        <div className="divide-y divide-gray-200">
          <AnimatePresence>
            {filteredAssets.map((asset, index) => (
              <motion.div
                key={asset.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: '#f8fafc' }}
                className="p-6 cursor-pointer transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">{asset.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(asset.status)}`}>
                        {getStatusLabel(asset.status)}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <span>📁</span>
                        <span>{asset.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📍</span>
                        <span>{asset.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>🏷️</span>
                        <span className="font-mono text-xs">{asset.rfidTag}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-gray-500 mb-1">Dernier scan</p>
                      <p className="text-sm font-medium text-gray-700">{asset.lastScan}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="px-4 py-2 bg-[#00AEEF] text-white rounded-lg font-medium hover:bg-[#0099d6] transition-colors"
                    >
                      Détails
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AssetList;
