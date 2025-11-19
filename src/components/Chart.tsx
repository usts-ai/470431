import React from 'react';
import { motion } from 'framer-motion';

interface ChartData {
  month: string;
  value: number;
}

interface ChartProps {
  data: ChartData[];
}

const Chart: React.FC<ChartProps> = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;

  return (
    <div className="h-64 flex items-end justify-between gap-2">
      {data.map((item, index) => {
        const height = ((item.value - minValue) / range) * 100;
        
        return (
          <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full h-full flex items-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                className="w-full bg-gradient-to-t from-[#002D62] via-[#00AEEF] to-cyan-400 rounded-t-lg relative group hover:opacity-80 transition-opacity"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                >
                  {item.value}
                </motion.div>
              </motion.div>
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className="text-sm font-medium text-gray-600"
            >
              {item.month}
            </motion.span>
          </div>
        );
      })}
    </div>
  );
};

export default Chart;
