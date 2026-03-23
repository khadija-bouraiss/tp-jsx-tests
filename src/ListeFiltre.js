import { useState } from 'react';

function ListeFiltre({ items, render }) {
    const [recherche, setRecherche] = useState('');

    const itemsFiltres = items.filter((item) =>
        item.toLowerCase().includes(recherche.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                placeholder="🔍 Rechercher..."
            />
            {render(itemsFiltres)}
        </div>
    );
}

export default ListeFiltre;