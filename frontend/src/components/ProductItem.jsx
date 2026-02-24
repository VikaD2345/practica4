import React from 'react';

export default function ProductItem({ product, onEdit, onDelete }) {
  return (
    <div className="productCard">
      <div className="productCard__header">
        <span className="productBadge">{product.category}</span>
        {product.rating && <span className="productRating">⭐ {product.rating}</span>}
      </div>
      <div className="productCard__body">
        <h3 className="productName">{product.name}</h3>
        <p className="productDesc">{product.description}</p>
      </div>
      <div className="productCard__footer">
        <div className="productMeta">
          <span className="productPrice">{product.price.toLocaleString('ru-RU')} ₽</span>
          <span className="productStock">На складе: {product.stock} шт.</span>
        </div>
        <div className="productActions">
          <button className="btn" onClick={() => onEdit(product)}>✏️ Изменить</button>
          <button className="btn btn--danger" onClick={() => onDelete(product.id)}>🗑 Удалить</button>
        </div>
      </div>
    </div>
  );
}
