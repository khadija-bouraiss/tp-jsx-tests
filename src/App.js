import React from 'react';
import './App.css';
import JSXDemo from './JSXDemo';
import ButtonWithLogging from './ButtonWithLogging';
import DataLoader from './DataLoader';
import withTimestamp from './withTimestamp';
import Button from './Button';
import ListeFiltre from './ListeFiltre';
import FormulaireSimple from './FormulaireSimple';

const ButtonWithTimestamp = withTimestamp(Button);

function App() {
  return (
    <div>
      <div className="app-header">
        <h1>⚛️ TP7 — JSX, Composition & Tests</h1>
        <p>JSX • HOC • Render Props • Testing Library</p>
      </div>

      <div className="contenu">

        <div className="card full-width">
          <h2 className="card-titre">📝 JSX Demo</h2>
          <JSXDemo />
        </div>

        <div className="card">
          <h2 className="card-titre">🔧 HOC — withLogging</h2>
          <ButtonWithLogging label="Cliquer ici" />
        </div>

        <div className="card">
          <h2 className="card-titre">🕐 HOC — withTimestamp</h2>
          <ButtonWithTimestamp label="Bouton avec timestamp" />
        </div>

        <div className="card">
          <h2 className="card-titre">📋 Render Props — DataLoader</h2>
          <DataLoader
            render={(data) => (
              <ul>
                {data.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            )}
          />
        </div>

        <div className="card">
          <h2 className="card-titre">🔍 Render Props — Liste filtrée</h2>
          <ListeFiltre
            items={['Khadija', 'Ahmed', 'Chayma', 'Yahya', 'Hanaa']}
            render={(items) => (
              <ul>
                {items.length === 0 ? (
                  <li>Aucun résultat</li>
                ) : (
                  items.map((name) => <li key={name}>{name}</li>)
                )}
              </ul>
            )}
          />
        </div>

        <div className="card full-width">
          <h2 className="card-titre">📬 Formulaire avec validation</h2>
          <FormulaireSimple />
        </div>

      </div>
    </div>
  );
}

export default App;