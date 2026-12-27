import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import Pagination from './Pagination';

const meta = {
    title: 'UI/Pagination',
    component: Pagination,
    args: { page: 2, totalPages: 5, onPageChange: () => {} },
    // Clicking Previous or Next updates the page shown in the story.
    render: function Render(args) {
        const [, updateArgs] = useArgs();
        return <Pagination {...args} onPageChange={(page) => updateArgs({ page })} />;
    },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MiddlePage: Story = {};
export const FirstPage: Story = { args: { page: 1 } };
export const LastPage: Story = { args: { page: 5 } };
