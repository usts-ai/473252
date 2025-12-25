import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChartCardProps {
  title: string;
  data: number[];
  labels: string[];
  color: string;
  delay?: number;
}

const ChartCard: React.FC<ChartCardProps> = ({
  title,
  data,
  labels,
  color,
  delay = 0,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxValue = Math.max(...data);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <h3 className="text-xl font-bold text-gray-800 mb-6">{title}</h3>
      
      <div className="flex items-end justify-between space-x-2 h-64">
        {data.map((value, index) => {
          const height = (value / maxValue) * 100;
          return (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="w-full flex flex-col items-center justify-end h-full">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.8, delay: delay + index * 0.1, ease: 'easeOut' }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  className="w-full rounded-t-lg relative cursor-pointer group"
                  style={{
                    background: hoveredIndex === index 
                      ? `linear-gradient(to top, ${color}, ${color}dd)`
                      : `linear-gradient(to top, ${color}80, ${color}40)`,
                  }}
                >
                  <AnimatePresence>
                    {hoveredIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm font-semibold whitespace-nowrap"
                      >
                        {value}
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
              <span className="text-xs text-gray-500 mt-2 text-center font-medium">
                {labels[index]}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ChartCard;
