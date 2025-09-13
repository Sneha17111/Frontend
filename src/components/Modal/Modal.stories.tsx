import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const ModalWithButton = ({ children, ...args }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        {children}
      </Modal>
    </>
  );
};

export const Default: Story = {
  render: () => (
    <ModalWithButton title="Default Modal">
      <p>This is a default modal with a title and close button.</p>
    </ModalWithButton>
  ),
};

export const WithoutTitle: Story = {
  render: () => (
    <ModalWithButton>
      <h3 style={{ margin: '0 0 1rem 0' }}>Custom Content</h3>
      <p>This modal doesn't have a title prop but has custom content.</p>
    </ModalWithButton>
  ),
};

export const Small: Story = {
  render: () => (
    <ModalWithButton title="Small Modal" size="sm">
      <p>This is a small modal.</p>
    </ModalWithButton>
  ),
};

export const Large: Story = {
  render: () => (
    <ModalWithButton title="Large Modal" size="lg">
      <div>
        <p>This is a large modal with more content.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <Button variant="primary" style={{ marginRight: '8px' }}>Save</Button>
        <Button variant="outline">Cancel</Button>
      </div>
    </ModalWithButton>
  ),
};

export const WithForm: Story = {
  render: () => (
    <ModalWithButton title="Contact Form">
      <form>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Name
          </label>
          <input
            type="text"
            id="name"
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
            }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Email
          </label>
          <input
            type="email"
            id="email"
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <Button type="submit" variant="primary">Submit</Button>
          <Button type="button" variant="outline">Cancel</Button>
        </div>
      </form>
    </ModalWithButton>
  ),
};