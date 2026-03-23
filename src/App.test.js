import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('affiche le titre principal', () => {
  render(<App />);
  expect(screen.getByText('TP7 — JSX, Composition & Tests')).toBeInTheDocument();
});

test('affiche Bonjour SIR', () => {
  render(<App />);
  expect(screen.getByText('Bonjour SIR')).toBeInTheDocument();
});

test('affiche le bouton HOC', () => {
  render(<App />);
  expect(screen.getByText('Cliquer ici')).toBeInTheDocument();
});

test('affiche la liste DataLoader', () => {
  render(<App />);
  expect(screen.getAllByText('Khadija').length).toBeGreaterThan(0);
  expect(screen.getAllByText('Ahmed').length).toBeGreaterThan(0);
  expect(screen.getAllByText('Chayma').length).toBeGreaterThan(0);
});