import { CheckCircle2, Clock, MapPin, XCircle } from 'lucide-react';

const booking = {
    pending: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
    accepted: { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: MapPin },
    completed: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle2 },
    cancelled: { color: 'bg-red-100 text-red-800 border-red-200', icon: XCircle },
};

const tractor = {
    available: 'bg-green-100 text-green-800 border-green-200',
    busy: 'bg-blue-100 text-blue-800 border-blue-200',
    maintenance: 'bg-red-100 text-red-800 border-red-200',
};

export type StatusBadgeProps = {
    /** A booking status (shown with an icon) or a tractor status (text only). */
    kind: 'booking' | 'tractor';
    status: string;
};

const StatusBadge = ({ kind, status }: StatusBadgeProps) => {
    if (kind === 'tractor') {
        const color = tractor[status as keyof typeof tractor] ?? 'bg-gray-100 text-gray-800 border-gray-200';
        return <span className={`border px-2.5 py-1 rounded-lg text-xs font-bold capitalize ${color}`}>{status}</span>;
    }

    const { color, icon: Icon } = booking[status as keyof typeof booking] ?? { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: Clock };
    return (
        <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold capitalize border ${color}`}>
            <Icon className="h-3.5 w-3.5 mr-1.5" />
            {status}
        </span>
    );
};

export default StatusBadge;
