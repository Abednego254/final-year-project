import type { Meta, StoryObj } from '@storybook/react-vite';
import { CalendarCheck, Tractor, TrendingUp } from 'lucide-react';
import StatCard from './StatCard';

// The figures in these stories are sample data.
const meta = {
    title: 'UI/StatCard',
    component: StatCard,
    args: { title: 'Total Revenue', value: 'KES 125,000', icon: TrendingUp, tone: 'brand' },
    argTypes: { icon: { control: false } },
    decorators: [(Story) => <div style={{ width: 280 }}><Story /></div>],
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Revenue: Story = {};
export const Bookings: Story = {
    args: { title: 'Active Bookings', value: 12, icon: CalendarCheck, tone: 'blue', footnote: 'Waiting for an operator' },
};
export const Fleet: Story = {
    args: { title: 'Total Fleet', value: 8, icon: Tractor, tone: 'indigo', footnote: '5 units available now', footnoteClassName: 'text-brand-600' },
};
export const LongValue: Story = { args: { value: 'KES 1,234,567,890', tone: 'emerald' } };
