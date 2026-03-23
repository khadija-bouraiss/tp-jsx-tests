import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Greeting from './Greeting';

test('affiche le message correct', () => {
    render(<Greeting name="Alice" />);
    expect(screen.getByText('Bonjour, Alice !')).toBeInTheDocument();
});

test('affiche un nom différent', () => {
    render(<Greeting name="Khadija" />);
    expect(screen.getByText('Bonjour, Khadija !')).toBeInTheDocument();
});