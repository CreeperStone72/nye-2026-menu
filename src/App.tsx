import ContainsAlcohol from './assets/images/contain-alcohol.svg';
import Sharp from './assets/images/sharp.svg';
import NonVegetarian from './assets/data/animals.json';
import Vegetarian from './assets/data/vegetarian.json';
import Sweet from './assets/data/sweet.json';
import Drinks from './assets/data/drinks.json';

function App() {
    return (
        <>
            <h1>Grand blind test du nouvel an ~ Buffet</h1>
            <div>
                <section>
                    <h3>Bouchées non végétariennes</h3>
                    <ul>
                        {NonVegetarian.map((name) => (
                            <li key={name}><img src={Sharp} alt='#' />{name}</li>
                        ))}
                    </ul>
                </section>
                <section>
                    <h3>Bouchées végétariennes</h3>
                    <ul>
                        {Vegetarian.map((name) => (
                            <li key={name}><img src={Sharp} alt='#' />{name}</li>
                        ))}
                    </ul>
                </section>
                <section>
                    <h3>Bouchées sucrées</h3>
                    <ul>
                        {Sweet.map((name) => (
                            <li key={name}><img src={Sharp} alt='#' />{name}</li>
                        ))}
                    </ul>
                </section>
                <section>
                    <h3>Boissons</h3>
                    <ul>
                        {Drinks.map((name) => (
                            <li key={name}><img src={Sharp} alt='#' />{name}</li>
                        ))}
                        <li><img src={ContainsAlcohol} alt='🍺' />Et pendant toute la soirée, des cocktails à la carte !</li>
                    </ul>
                </section>
            </div>
        </>
    )
}

export default App
