// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockNFTScorer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockNFTScorer/i);
    expect(titleElement).toBeInTheDocument();
});
