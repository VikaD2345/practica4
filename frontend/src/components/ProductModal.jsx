import React, { useEffect, useState } from 'react';

const EMPTY = { name: '', category: '', description: '', price: '', stock: '', rating: '' };

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (!open) return;
    if (initialProduct) {
      setForm({
        name: initialProduct.name,
        category: initialProduct.category,
        description: initialProduct.description,
        price: String(initialProduct.price),
        stock: String(initialProduct.stock),
        rating: initialProduct.rating != null ? String(initialProduct.rating) : '',
      });
    } else {
      setForm(EMPTY);
    }
  }, [open, initialProduct]);

  if (!open) return null;

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category.trim() || !form.description.trim()) {
      alert('Заполните название, категорию и описание');
      return;
    }
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!Number.isFinite(price) || price < 0) { alert('Некорректная цена'); return; }
    if (!Number.isInteger(stock) || stock < 0) { alert('Некорректное количество'); return; }
    onSubmit({
      id: initialProduct?.id,
      name: form.name.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      price,
      stock,
      rating: form.rating !== '' ? Number(form.rating) : null,
    });
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal__header">
          <div className="modal__title">{mode === 'edit' ? 'Редактировать товар' : 'Добавить товар'}</div>
          <button className="iconBtn" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          {[
            { label: 'Название', field: 'name', placeholder: 'Например, MacBook Air' },
            { label: 'Категория', field: 'category', placeholder: 'Например, Ультрабуки' },
            { label: 'Описание', field: 'description', placeholder: 'Краткое описание товара' },
            { label: 'Цена (₽)', field: 'price', placeholder: 'Например, 89990' },
            { label: 'На складе (шт.)', field: 'stock', placeholder: 'Например, 5' },
            { label: 'Рейтинг (0–5)', field: 'rating', placeholder: 'Например, 4.7 (необязательно)' },
          ].map(({ label, field, placeholder }) => (
            <label className="label" key={field}>
              {label}
              <input
                className="input"
                value={form[field]}
                onChange={set(field)}
                placeholder={placeholder}
              />
            </label>
          ))}
          <div className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn btn--primary">
              {mode === 'edit' ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
