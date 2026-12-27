import type { Meta, StoryObj } from '@storybook/react-vite';
import StatusBadge from './StatusBadge';

const meta = {
    title: 'UI/StatusBadge',
    component: StatusBadge,
    args: { kind: 'booking', status: 'pending' },
    argTypes: { kind: { control: 'radio', options: ['booking', 'tractor'] } },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Accepted: Story = { args: { status: 'accepted' } };
export const Completed: Story = { args: { status: 'completed' } };
export const Cancelled: Story = { args: { status: 'cancelled' } };
export const TractorAvailable: Story = { args: { kind: 'tractor', status: 'available' } };
export const TractorBusy: Story = { args: { kind: 'tractor', status: 'busy' } };
export const TractorMaintenance: Story = { args: { kind: 'tractor', status: 'maintenance' } };
export const UnknownStatus: Story = { args: { status: 'unknown' } };
