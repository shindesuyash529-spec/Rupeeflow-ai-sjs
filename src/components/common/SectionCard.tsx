import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface SectionCardProps {
  title?: string;
  subtitle?: string;
  icon?: LucideIcon;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  headerClassName?: string;
  delay?: number;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  title,
  subtitle,
  icon: Icon,
  badge,
  actions,
  children,
  className = '',
  bodyClassName = 'p-4 sm:p-5',
  headerClassName = '',
  delay = 0,
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35, delay, ease: [0.25, 0.1, 0.25, 1.0] }}
      className={`rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] shadow-2xs overflow-hidden transition-all ${className}`}
    >
      {(title || Icon || actions || badge) && (
        <div className={`p-4 sm:p-5 border-b border-[#E5E7EB] dark:border-[#1F2937] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 ${headerClassName}`}>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] dark:bg-slate-800 text-[#111827] dark:text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Icon size={16} />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                {title && (
                  <h3 className="text-sm font-semibold text-[#111827] dark:text-white tracking-tight">
                    {title}
                  </h3>
                )}
                {badge}
              </div>
              {subtitle && (
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {actions && <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">{actions}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </motion.section>
  );
};
