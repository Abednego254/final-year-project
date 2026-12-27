import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

// Full class names, so Tailwind can find them.
const tones = {
    brand: { blob: 'bg-brand-50', box: 'bg-brand-100', icon: 'text-brand-600' },
    blue: { blob: 'bg-blue-50', box: 'bg-blue-100', icon: 'text-blue-600' },
    indigo: { blob: 'bg-indigo-50', box: 'bg-indigo-100', icon: 'text-indigo-600' },
    emerald: { blob: 'bg-emerald-50', box: 'bg-emerald-100', icon: 'text-emerald-600' },
};

export type StatCardProps = {
    title: string;
    value: ReactNode;
    icon: LucideIcon;
    tone: keyof typeof tones;
    footnote?: ReactNode;
    footnoteClassName?: string;
    /** Animation passed down by the dashboard's staggered list. */
    variants?: Variants;
};

const StatCard = ({ title, value, icon: Icon, tone, footnote, footnoteClassName = 'text-gray-500', variants }: StatCardProps) => (
    <motion.div variants={variants} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className={`absolute -right-4 -top-4 ${tones[tone].blob} w-24 h-24 rounded-full group-hover:scale-110 transition-transform duration-500`}></div>
        <div className="relative">
            <div className={`p-3 ${tones[tone].box} rounded-xl w-fit`}>
                <Icon className={`h-6 w-6 ${tones[tone].icon}`} />
            </div>
            <div className="mt-4">
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">{title}</p>
                <h3 className="text-2xl font-black text-gray-900 mt-1">{value}</h3>
                {footnote && (
                    <p className={`text-xs font-semibold mt-2 flex items-center ${footnoteClassName}`}>{footnote}</p>
                )}
            </div>
        </div>
    </motion.div>
);

export default StatCard;
