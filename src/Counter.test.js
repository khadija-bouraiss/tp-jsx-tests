import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Counter from './Counter';

test('affiche 0 au départ', () => {
    render(<Counter />);
    expect(screen.getByText('Compteur : 0')).toBeInTheDocument();
});

test('incrémente le compteur au clic', () => {
    render(<Counter />);
    const boutonPlus = screen.getByText('+');
    fireEvent.click(boutonPlus);
    expect(screen.getByText('Compteur : 1')).toBeInTheDocument();
});

test('décrémente le compteur au clic', () => {
    render(<Counter />);
    const boutonMoins = screen.getByText('-');
    fireEvent.click(boutonMoins);
    expect(screen.getByText('Compteur : -1')).toBeInTheDocument();
});

test('remet le compteur à zéro', () => {
    render(<Counter />);
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('Reset'));
    expect(screen.getByText('Compteur : 0')).toBeInTheDocument();
});