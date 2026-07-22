"use client";

import { useState } from "react";
import { Product } from "../types/Product";
import { addToCart } from "../redux/cartSlice";
import { useAppDispatch } from "../redux/hooks";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="product-card">
        <img 
          src={product.image} 
          alt={product.title} 
          onClick={() => setIsModalOpen(true)}
          style={{ cursor: 'pointer' }}
          title="Ver resumen"
        />

        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-price">${product.price}</p>
          <button
            className="add-button"
            onClick={() => dispatch(addToCart(product))}
          >
            Agregar al carrito
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '12px',
            maxWidth: '500px',
            width: '90%',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
          }}>
            <h2 style={{ marginBottom: '15px', color: '#1e293b' }}>{product.title}</h2>
            <p style={{ marginBottom: '20px', lineHeight: '1.6', color: '#333' }}>{product.summary}</p>
            <button 
              onClick={() => setIsModalOpen(false)}
              style={{
                background: '#0ea5e9',
                color: 'white',
                border: 'none',
                padding: '10px 25px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'background 0.3s'
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
