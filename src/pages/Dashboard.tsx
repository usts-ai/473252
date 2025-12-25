import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import RecentScans from '../components/RecentScans';
import PartnersList from '../components/PartnersList';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Utilisateurs actifs',
      value: '12 458',
      change: '+12.5%',
      icon: '👥',
      color: '#007BFF',
    },
    {
      title: 'Scans aujourd\'hui',
      value: '1 247',
      change: '+8.2%',
      icon: '📱',
      color: '#7B1FA2',
    },
    {
      title: 'Partenaires',
      value: '156',
      change: '+3',
      icon: '🤝',
      color: '#40E0D0',
    },
    {
      title: 'Revenus mensuels',
      value: '124 580 €',
      change: '+15.3%',
      icon: '💰',
      color: '#00C9FF',
    },
  ];

  const weeklyData = [450, 520, 480, 610, 580, 720, 680];
  const weeklyLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  const monthlyData = [3200, 3450, 3800, 4200, 4100, 4500, 4800, 5000];
  const monthlyLabels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
              Tableau de bord
            </h1>
            <p className="text-gray-600 text-lg">
              Vue d'ensemble de votre plateforme BYÜ
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                icon={stat.icon}
                color={stat.color}
                delay={index * 0.1}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ChartCard
              title="Scans hebdomadaires"
              data={weeklyData}
              labels={weeklyLabels}
              color="#007BFF"
              delay={0.2}
            />
            <ChartCard
              title="Revenus mensuels"
              data={monthlyData}
              labels={monthlyLabels}
              color="#7B1FA2"
              delay={0.3}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentScans />
            <PartnersList />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] rounded-2xl shadow-xl p-8 text-white"
          >
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold mb-2">
                  Système de carte membre digitale
                </h3>
                <p className="text-white/90">
                  Gérez efficacement vos utilisateurs, partenaires et facturation
                  avec notre plateforme complète.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-[#007BFF] font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                Explorer les fonctionnalités
              </motion.button>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
