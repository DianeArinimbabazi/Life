import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the app without crashing', () => {
  render(<App />);
  const headings = screen.getAllByText(/Life Hub/i);
  expect(headings.length).toBeGreaterThan(0);
});
