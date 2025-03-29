import React, { useEffect, useState } from 'react';

function AdminCompras() {
  const [compras, setCompras] = useState([]);

  useEffect(() => {
    const fetchCompras = async () => {
      try {
        const res = await fetch('https://game-hive.onrender.com/purchases');
        const data = await res.json();
        setCompras(data);
      } catch (err) {
        console.error('Erro ao buscar compras:', err);
      }
    };

    fetchCompras();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>📊 Relatório de Compras</h2>
      {compras.length === 0 ? (
        <p>Nenhuma compra registrada ainda.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Jogo</th>
              <th>Preço</th>
              <th>Comprador</th>
              <th>Dev ID</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {compras.map((compra, index) => (
              <tr key={index}>
                <td>{compra.game.title}</td>
                <td>R$ {compra.game.price.toFixed(2)}</td>
                <td>{compra.comprador.email}</td>
                <td>{compra.developerId}</td>
                <td>{new Date(compra.purchaseDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminCompras;

  