import type { Meta, StoryObj } from '@storybook/react-vite';

import AnchorLink from './AnchorLink';

// AnchorLink is not exported. It is what `useLink` returns when no
// LinkProvider is present: a native anchor that renders `to` as its href.
const meta = {
  title: 'Atoms/AnchorLink',
  component: AnchorLink,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    to: '/about',
    children: 'About',
  },
} satisfies Meta<typeof AnchorLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
