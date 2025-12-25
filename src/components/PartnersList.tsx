import React from 'react';
import { motion } from 'framer-motion';

interface Partner {
  id: string;
  name: string;
  category: string;
  scans: number;
  revenue: string;
  status: 'active' | 'inactive';
}

const PartnersList: React.FC = () => {
  const partners: Partner[] = [
    { id: '1', name: 'Café Parisien', category: 'Restauration', scans: 1247, revenue: '12 450 €', status: 'active' },
    { id: '2', name: 'Restaurant Le Bistrot', category: 'Restauration', scans: 892, revenue: '8 920 €', status: 'active' },
    { id: '3', name: 'Boulangerie La Madeleine', category: 'Alimentation', scans: 2156, revenue: '21 560 €', status: 'active' },
    { id: '4', name: 'Librairie Francophone', category: 'Culture', scans: 456, revenue: '4 560 €', status: 'active' },
    { id: '5', name: 'Gym Fit & Fun', category: 'Sport', scans: 678, revenue: '6 780 €', status: 'inactive' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Partenaires actifs</h3>
        <motion.a
          href="#"
          whileHover={{ x: 5 }}
          className="text-sm text-[#007BFF] font-medium hover:underline"
        >
          Gérer
        </motion.a>
      </div>

      <div className="space-y-4">
        {partners.map((partner, index) => (
          <motion.div
            key={partner.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            whileHover={{ x: 5, backgroundColor: '#f9fafb' }}
            className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#007BFF]/20 transition-all cursor-pointer"
          >
            <div className="flex items-center space-x-4 flex-1">
              <div className="w-14 h-14 bg-gradient-to-br from-[#7B1FA2] to-[#40E0D0] rounded-xl flex items-center justify-center text-white font-bold text-lg">
                {partner.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <p className="font-semibold text-gray-800">{partner.name}</p>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      partner.status === 'active'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {partner.status === 'active' ? 'Actif' : 'Inactif'}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{partner.category}</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-right">
              <div>
                <p className="text-sm text-gray-500">Scans</p>
                <p className="font-semibold text-gray-800">{partner.scans.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Revenus</p>
                <p className="font-semibold text-[#007BFF]">{partner.revenue}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PartnersList;
