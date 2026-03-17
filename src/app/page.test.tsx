import { render, screen } from '@testing-library/react';
import HomePage from './page';

describe('HomePage', () => {
  it('renders the hero heading', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', {
        name: /quiet, atmospheric paintings/i,
      }),
    ).toBeInTheDocument();
  });
});

