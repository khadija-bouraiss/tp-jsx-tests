import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FormulaireSimple from './FormulaireSimple';

test('affiche une erreur si le champ est vide', () => {
    render(<FormulaireSimple />);
    const bouton = screen.getByText('Envoyer');
    fireEvent.click(bouton);
    expect(screen.getByRole('alert')).toHaveTextContent(
        'Le nom est obligatoire'
    );
});

test('pas d\'erreur si le champ est rempli', () => {
    render(<FormulaireSimple />);
    const input = screen.getByPlaceholderText('Votre nom');
    fireEvent.change(input, { target: { value: 'Khadija' } });
    fireEvent.click(screen.getByText('Envoyer'));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

test('efface l\'erreur quand on tape', () => {
    render(<FormulaireSimple />);
    fireEvent.click(screen.getByText('Envoyer'));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    fireEvent.change(
        screen.getByPlaceholderText('Votre nom'),
        { target: { value: 'Khadija' } }
    );
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});