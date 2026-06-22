import React from 'react';
import styles from './Carrinho.module.css';

export default function Carrinho({ itens }) {
  const total = itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  return (
    <div className={styles.containerCarrinho}>
      <h2>Seu Carrinho</h2>

      <div className={styles.listaProdutos}>
        {itens.map((item) => (
          <div key={item.id} className={styles.cardItem}>
            <img src={item.imagem} alt={item.nome} className={styles.fotoProduto} />
            <div className={styles.infoProduto}>
              <h3>{item.nome}</h3>
              <p>Quantidade: {item.quantidade}</p>
            </div>
            <div className={styles.precoBox}>R$ { (item.preco * item.quantidade).toFixed(2) }</div>
          </div>
        ))}
      </div>

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalBox}>
        <div>Total</div>
        <div className={styles.valorDestaque}>R$ {total.toFixed(2)}</div>
      </div>

      <button className={styles.botaoFinalizar}>Finalizar Compra</button>
    </div>
  );
}
