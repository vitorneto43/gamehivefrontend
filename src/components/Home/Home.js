import React, { useEffect, useState, useContext } from 'react';
import GameCard from '../GameCard/GameCard';
import { AuthContext } from '../../context/AuthContext';
import styles from './Home.module.css';

function Home() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [termoBusca, setTermoBusca] = useState('');
  const { auth } = useContext(AuthContext);

  const fetchGames = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://game-hive.onrender.com/games');
      if (!res.ok) throw new Error('Erro ao buscar jogos');

      const data = await res.json();
      setGames(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const buscarJogos = async () => {
    if (!termoBusca.trim()) {
      fetchGames(); // Se o campo estiver vazio, mostra todos os jogos
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`https://game-hive.onrender.com/games/search?q=${encodeURIComponent(termoBusca)}`);
      if (!res.ok) throw new Error('Erro ao buscar jogos');

      const data = await res.json();
      setGames(data);
    } catch (err) {
      console.error('Erro na busca:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Vitrine de Games 🎮</h2>
      <img
        src="/ChatGPT Image 29 de mar. de 2025, 21_04_50.png"
        alt="Ganhe 90% por venda no Game Hive"
        style={{
          width: '100%',
          height: 'auto', // Altura automática para manter a proporção
          objectFit: 'contain', // Não corta a imagem
          borderRadius: '12px',
          marginBottom: '20px'
        }}
      />


      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="🔍 Pesquisar jogos por título..."
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          className={styles.searchInput}
        />
        <button onClick={buscarJogos} className={styles.searchButton}>Buscar</button>
      </div>

      {loading ? (
        <p>Carregando jogos...</p>
      ) : (
        <div className={styles.grid}>
          {games.length === 0 ? (
            <p>🚀 Nenhum jogo encontrado!</p>
          ) : (
            games.map((game) => (
              <GameCard key={game._id} game={game} auth={auth} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Home;





