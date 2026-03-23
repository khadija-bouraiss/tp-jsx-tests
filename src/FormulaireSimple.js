import { useState } from 'react';

function FormulaireSimple() {
    const [nom, setNom] = useState('');
    const [erreur, setErreur] = useState('');
    const [succes, setSucces] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (nom.trim() === '') {
            setErreur('Le nom est obligatoire');
            setSucces(false);
            return;
        }
        setErreur('');
        setSucces(true);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={nom}
                onChange={(e) => {
                    setNom(e.target.value);
                    if (e.target.value.trim() !== '') setErreur('');
                }}
                placeholder="Votre nom"
            />
            <button type="submit">Envoyer</button>
            {erreur && <p role="alert">{erreur}</p>}
            {succes && <p role="status">Bonjour, {nom} !</p>}
        </form>
    );
}

export default FormulaireSimple;