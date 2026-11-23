import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlPlus } from 'react-icons/sl';

interface DropdownItemProps {
   title: string, 
   content: string,
}

const DropdownItem: React.FC<DropdownItemProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div className="bg-white rounded-2xl p-6 sm:p-7 border border-purple/15 shadow-sm hover:shadow-md transition-all duration-200">
      <div 
        className="flex justify-between items-center cursor-pointer select-none" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg sm:text-xl font-bold font-fraunces-slab text-gray-900 flex-grow pr-4">{title}</h3>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-purple/10 flex items-center justify-center text-purple"
        >
          <SlPlus className="text-purple text-xl" />
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-gray-600 mt-4 leading-relaxed font-work-sans text-sm sm:text-base border-t border-gray-100 pt-4">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DropdownItem;