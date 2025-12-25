import React from 'react';
import { motion } from 'framer-motion';

interface Scan {
  id: string;
  userName: string;
  partnerName: string;
  time: string;
  status: 'success' | 'pending';
}

const RecentScans: React.FC = () => {
  const scans: Scan[] = [
    { id: '1', userName: 'Marie Dubois', partnerName: 'Café Parisien', time: 'Il y a 5 min', status: 'success' },
    { id: '2', userName: 'Jean Martin', partnerName: 'Restaurant Le Bistrot', time: 'Il y a 12 min', status: 'success' },
    { id: '3', userName: 'Sophie Bernard', partnerName: 'Boulangerie La Madeleine', time: 'Il y a 18 min', status: 'success' },
    { id: '4', userName: 'Pierre Leroy', partnerName: 'Café Parisien', time: 'Il y a 25 min', status: 'success' },
    { id: '5', userName: 'Emma Rousseau', partnerName: 'Restaurant Le Bistrot', time: 'Il y a 32 min', status: 'pending' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Scans récents</h3>
        <motion.a
          href="#"
          whileHover={{ x: 5 }}
          className="text-sm text-[#007BFF] font-medium hover:underline"
        >
          Voir tout
        </motion.a>
      </div>

      <div className="space-y-4">
        {scans.map((scan, index) => (
          <motion.div
            key={scan.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            whileHover={{ x: 5, backgroundColor: '#f9fafb' }}
            className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#007BFF]/20 transition-all cursor-pointer"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#007BFF] to-[#40E0D0] rounded-full flex items-center justify-center text-white font-bold">
                {scan.userName.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{scan.userName}</p>
                <p className="text-sm text-gray-500">{scan.partnerName}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">{scan.time}</span>
              <motion.div
                className={`w-3 h-3 rounded-full ${
                  scan.status === 'success' ? 'bg-green-500' : 'bg-yellow-500'
                }`}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentScans;
