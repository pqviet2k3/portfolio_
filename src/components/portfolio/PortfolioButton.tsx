'use client';

import { motion } from 'framer-motion';

type PortfolioButtonProps = {
  href: string;
  children: React.ReactNode;
  variant: 'primary' | 'secondary';
  download?: boolean;
  icon?: React.ReactNode;
};

export function PortfolioButton(props: PortfolioButtonProps) {
  const baseClass =
    'inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors';

  const variantClass =
    props.variant === 'primary'
      ? 'border border-[#818CF8] bg-[#818CF8] text-white hover:border-[#A5B4FC] hover:bg-[#A5B4FC] hover:shadow-lg hover:shadow-[#818CF8]/30'
      : 'border border-[#38BDF8] bg-transparent text-[#38BDF8] hover:border-[#7DD3FC] hover:bg-[#38BDF8]/10 hover:shadow-lg hover:shadow-[#38BDF8]/20';

  return (
    <motion.a
      href={props.href}
      download={props.download}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClass} ${variantClass}`}
    >
      {props.children}
      {props.icon}
    </motion.a>
  );
}
