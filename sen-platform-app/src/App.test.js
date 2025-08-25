import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the main page with the title', () => {
  render(<App />);
  const titleElement = screen.getByText(/SEN Platform/i);
  expect(titleElement).toBeInTheDocument();
});
