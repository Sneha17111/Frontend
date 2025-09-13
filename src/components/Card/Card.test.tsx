import { render, screen, fireEvent } from '@testing-library/react';
import { Card, CardHeader, CardBody, CardFooter } from './Card';

describe('Card', () => {
  it('renders children correctly', () => {
    render(
      <Card>
        <div>Card content</div>
      </Card>
    );
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies correct variant styles', () => {
    const { container } = render(
      <Card variant="elevated">
        <div>Elevated card</div>
      </Card>
    );
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveStyle({ border: 'none' });
  });

  it('handles hoverable prop', () => {
    const onClick = vi.fn();
    render(
      <Card hoverable onClick={onClick}>
        <div>Hoverable card</div>
      </Card>
    );
    const card = screen.getByText('Hoverable card').parentElement;
    expect(card).toHaveStyle({ cursor: 'pointer' });
  });

  it('supports click events when hoverable', () => {
    const onClick = vi.fn();
    render(
      <Card hoverable onClick={onClick}>
        <div>Clickable card</div>
      </Card>
    );
    fireEvent.click(screen.getByText('Clickable card'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders with different padding options', () => {
    const { rerender, container } = render(
      <Card padding="none">
        <div>No padding</div>
      </Card>
    );
    let card = container.firstChild as HTMLElement;
    expect(card).toHaveStyle({ padding: '0' });

    rerender(
      <Card padding="lg">
        <div>Large padding</div>
      </Card>
    );
    card = container.firstChild as HTMLElement;
    expect(card).toHaveStyle({ padding: '2rem' });
  });
});

describe('CardHeader', () => {
  it('renders header content', () => {
    render(
      <Card>
        <CardHeader>
          <h3>Header Title</h3>
        </CardHeader>
      </Card>
    );
    expect(screen.getByText('Header Title')).toBeInTheDocument();
  });
});

describe('CardBody', () => {
  it('renders body content', () => {
    render(
      <Card>
        <CardBody>
          <p>Body content</p>
        </CardBody>
      </Card>
    );
    expect(screen.getByText('Body content')).toBeInTheDocument();
  });
});

describe('CardFooter', () => {
  it('renders footer content', () => {
    render(
      <Card>
        <CardFooter>
          <button>Footer Button</button>
        </CardFooter>
      </Card>
    );
    expect(screen.getByRole('button', { name: 'Footer Button' })).toBeInTheDocument();
  });
});