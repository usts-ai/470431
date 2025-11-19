import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ScanPanel: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanMode, setScanMode] = useState<'single' | 'batch'>('single');
  const [scannedItems, setScannedItems] = useState<string[]>([]);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      const newItem = `RFID-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      setScannedItems(prev => [newItem, ...prev]);
      setIsScanning(false);
    }, 2000);
  };

  const recentScans = [
    { id: '1', tag: 'RFID-001234', name: 'Ordinateur portable', time: 'Il y a 2 min', status: 'success' },
    { id: '2', tag: 'RFID-001235', name: 'Imprimante HP', time: 'Il y a 5 min', status: 'success' },
    { id: '3', tag: 'RFID-001236', name: 'Tablette Samsung', time: 'Il y a 8 min', status: 'warning' },
    { id: '4', tag: 'RFID-001237', name: 'Projecteur Epson', time: 'Il y a 12 min', status: 'success' }
  ];

  return (
    <div className="space-y-6">
      {/* Panneau de scan principal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Zone de scan */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-[#002D62] mb-6">
            Scanner RFID
          </h2>

          {/* Sélection du mode */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Mode de scan
            </label>
            <div className="flex gap-4">
              {[
                { id: 'single', label: 'Scan individuel', icon: '📱' },
                { id: 'batch', label: 'Scan batch', icon: '📦' }
              ].map((mode) => (
                <motion.button
                  key={mode.id}
                  onClick={() => setScanMode(mode.id as any)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                    scanMode === mode.id
                      ? 'border-[#00AEEF] bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{mode.icon}</div>
                  <div className="font-semibold text-gray-800">{mode.label}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Zone de scan visuelle */}
          <div className="relative mb-6">
            <motion.div
              animate={isScanning ? {
                boxShadow: [
                  '0 0 0 0 rgba(0, 174, 239, 0.7)',
                  '0 0 0 20px rgba(0, 174, 239, 0)',
                  '0 0 0 0 rgba(0, 174, 239, 0)'
                ]
              } : {}}
              transition={{ duration: 2, repeat: isScanning ? Infinity : 0 }}
              className="aspect-video bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-dashed border-[#00AEEF] flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                {isScanning ? (
                  <motion.div
                    key="scanning"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-center"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="text-6xl mb-4"
                    >
                      📡
                    </motion.div>
                    <p className="text-lg font-semibold text-[#002D62]">
                      Scan en cours...
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                  >
                    <div className="text-6xl mb-4">📱</div>
                    <p className="text-gray-600">
                      Prêt à scanner
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      {scanMode === 'single' ? 'Approchez un tag RFID' : 'Approchez plusieurs tags RFID'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bouton de scan */}
          <motion.button
            onClick={handleScan}
            disabled={isScanning}
            whileHover={{ scale: isScanning ? 1 : 1.02 }}
            whileTap={{ scale: isScanning ? 1 : 0.98 }}
            className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all ${
              isScanning
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#002D62] to-[#00AEEF] hover:shadow-xl'
            }`}
          >
            {isScanning ? 'Scan en cours...' : 'Démarrer le scan'}
          </motion.button>
        </motion.div>

        {/* Statistiques de scan */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Stats rapides */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-[#002D62] mb-4">
              Statistiques
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Scans aujourd\'hui', value: '342', icon: '📊' },
                { label: 'Taux de réussite', value: '98.5%', icon: '✅' },
                { label: 'Tags détectés', value: '1,247', icon: '🏷️' },
                { label: 'Erreurs', value: '5', icon: '⚠️' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl"
                >
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <p className="text-2xl font-bold text-[#002D62]">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Historique récent */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-[#002D62] mb-4">
              Scans récents
            </h3>
            <div className="space-y-3">
              {recentScans.map((scan, index) => (
                <motion.div
                  key={scan.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      scan.status === 'success' ? 'bg-green-500' : 'bg-orange-500'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-800">{scan.name}</p>
                      <p className="text-xs text-gray-500 font-mono">{scan.tag}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{scan.time}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Liste des items scannés */}
      {scannedItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-[#002D62] mb-4">
            Items scannés ({scannedItems.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {scannedItems.map((item, index) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="px-4 py-2 bg-gradient-to-r from-[#00AEEF] to-cyan-500 text-white rounded-lg font-mono text-sm"
                >
                  {item}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ScanPanel;
