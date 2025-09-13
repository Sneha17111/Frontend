import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardBody, CardFooter } from './Card';
import { Button } from '../Button/Button';
import { Heart, Share2, MessageCircle } from 'lucide-react';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outlined', 'elevated'],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
    hoverable: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <div>
        <h3 style={{ margin: '0 0 1rem 0' }}>Card Title</h3>
        <p style={{ margin: 0 }}>This is a default card with some content.</p>
      </div>
    ),
  },
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    children: (
      <div>
        <h3 style={{ margin: '0 0 1rem 0' }}>Outlined Card</h3>
        <p style={{ margin: 0 }}>This card has an outlined variant.</p>
      </div>
    ),
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: (
      <div>
        <h3 style={{ margin: '0 0 1rem 0' }}>Elevated Card</h3>
        <p style={{ margin: 0 }}>This card has an elevated variant with more shadow.</p>
      </div>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    hoverable: true,
    children: (
      <div>
        <h3 style={{ margin: '0 0 1rem 0' }}>Hoverable Card</h3>
        <p style={{ margin: 0 }}>Hover over this card to see the effect.</p>
      </div>
    ),
  },
};

export const WithHeaderBodyFooter: Story = {
  render: () => (
    <Card style={{ maxWidth: '400px' }}>
      <CardHeader>
        <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '600' }}>
          Product Card
        </h3>
        <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280', fontSize: '0.875rem' }}>
          Premium subscription
        </p>
      </CardHeader>
      <CardBody>
        <p style={{ margin: '0 0 1rem 0' }}>
          Get access to all premium features including advanced analytics, 
          priority support, and unlimited projects.
        </p>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>
          $29<span style={{ fontSize: '1rem', fontWeight: 'normal', color: '#6b7280' }}>/mo</span>
        </div>
      </CardBody>
      <CardFooter>
        <Button fullWidth variant="primary">
          Get Started
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const BlogPostCard: Story = {
  render: () => (
    <Card hoverable variant="outlined" style={{ maxWidth: '400px' }}>
      <CardBody>
        <div style={{ marginBottom: '1rem' }}>
          <img
            src="https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg"
            alt="Blog post"
            style={{
              width: '100%',
              height: '200px',
              objectFit: 'cover',
              borderRadius: '0.5rem',
            }}
          />
        </div>
        <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
          March 15, 2024
        </div>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.25rem', fontWeight: '600' }}>
          Building Modern Web Applications
        </h3>
        <p style={{ margin: '0 0 1rem 0', color: '#6b7280' }}>
          Learn the best practices for building scalable and maintainable web applications 
          using modern frameworks and tools.
        </p>
      </CardBody>
      <CardFooter>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.25rem', 
              background: 'none', 
              border: 'none', 
              color: '#6b7280',
              cursor: 'pointer' 
            }}>
              <Heart size={16} />
              24
            </button>
            <button style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.25rem', 
              background: 'none', 
              border: 'none', 
              color: '#6b7280',
              cursor: 'pointer' 
            }}>
              <MessageCircle size={16} />
              8
            </button>
          </div>
          <button style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.25rem', 
            background: 'none', 
            border: 'none', 
            color: '#6b7280',
            cursor: 'pointer' 
          }}>
            <Share2 size={16} />
          </button>
        </div>
      </CardFooter>
    </Card>
  ),
};

export const NoPadding: Story = {
  args: {
    padding: 'none',
    variant: 'outlined',
    children: (
      <div>
        <img
          src="https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg"
          alt="Card image"
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />
        <div style={{ padding: '1rem' }}>
          <h3 style={{ margin: '0 0 0.5rem 0' }}>Image Card</h3>
          <p style={{ margin: 0 }}>This card has no padding on the container but content padding.</p>
        </div>
      </div>
    ),
    style: { maxWidth: '300px' },
  },
};