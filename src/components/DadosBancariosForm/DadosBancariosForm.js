import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

function DadosBancariosForm() {
  const { auth } = useContext(AuthContext);
  const [dados, setDados] = useState({
    bankName: '',
    agency: '',
    accountNumber: '',
    accountType: '',
    cpf: ''
  });

  const handleChange = e => {
    setDados({ ...dados, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const res = await fetch('https://game-hive.onrender.com/user/bank', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`
        },
        body: JSON.stringify(dados)
      });

      const data = await res.json();
      alert(data.message);
    } catch (err) {
      console.error('Erro ao enviar dados bancários:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>💳 Dados Bancários para Repasse</h2>
      <input name="bankName" placeholder="Banco (ex: Nubank)" onChange={handleChange} required />
      <input name="agency" placeholder="Agência" onChange={handleChange} required />
      <input name="accountNumber" placeholder="Número da Conta" onChange={handleChange} required />
      <input name="accountType" placeholder="Tipo (Corrente ou Poupança)" onChange={handleChange} required />
      <input name="cpf" placeholder="CPF do titular" onChange={handleChange} required />
      <button type="submit">Salvar Dados</button>
    </form>
  );
}

export default DadosBancariosForm;
