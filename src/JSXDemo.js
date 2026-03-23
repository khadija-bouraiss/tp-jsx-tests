import React from 'react';

function JSXDemo() {
    const elementJSX = <h1 className="titre">Bonjour SIR</h1>;

    const elementJS = React.createElement(
        'h1',
        { className: 'titre' },
        'Bonjour tout le monde !!!'
    );

    return (
        <div>
            {elementJSX}
            {elementJS}
            <label htmlFor="champ">Entrez votre nom :</label>
            <input id="champ" placeholder="Votre nom..." />
        </div>
    );
}

export default JSXDemo;