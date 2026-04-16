'use client';
import { useState } from 'react';

const initialProducts = [
  {
    id: 1,
    name: 'Velvet Rose Serum',
    category: 'Арьс засал',
    price: 89000,
    badge: 'Шилдэг',
    emoji: '🌹',
    description: 'Залуулах үйлчилгээтэй, 30мл',
  },
  {
    id: 2,
    name: 'Pearl Glow Cream',
    category: 'Чийгшүүлэгч',
    price: 65000,
    badge: 'Шинэ',
    emoji: '🤍',
    description: 'Тэнхээтэй, гэрэлтүүлэгч, 50мл',
  },
  {
    id: 3,
    name: 'Sakura Lip Elixir',
    category: 'Уруул',
    price: 32000,
    badge: 'Хит',
    emoji: '🌸',
    description: 'Чийгшүүлэх, ягаан өнгийн аяс',
  },
  {
    id: 4,
    name: 'Gold Radiance Mask',
    category: 'Маск',
    price: 120000,
    badge: 'Luxury',
    emoji: '✨',
    description: 'Алтан ширхэгтэй, 75мл',
  },
  {
    id: 5,
    name: 'Midnight Eye Elixir',
    category: 'Нүдний тойрог',
    price: 74000,
    badge: '',
    emoji: '🌙',
    description: 'Харанхуй тойрог арилгах, 15мл',
  },
  {
    id: 6,
    name: 'Pure Glow Toner',
    category: 'Арьс засал',
    price: 48000,
    badge: 'Борлуулалт',
    emoji: '💎',
    description: 'Нүх нарийсгах, 150мл',
  },
];

const categories = [
  'Бүгд',
  'Арьс засал',
  'Чийгшүүлэгч',
  'Уруул',
  'Маск',
  'Нүдний тойрог',
];

const badgeColors: Record<string, string> = {
  Шилдэг: '#c9a96e',
  Шинэ: '#7eb8a4',
  Хит: '#c97b7b',
  Luxury: '#9b7ec8',
  Борлуулалт: '#7899c9',
};

export default function BeautyStore() {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState('Бүгд');
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [added, setAdded] = useState<number | null>(null);

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === 'Бүгд' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing)
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      return [...prev, { ...product, qty: 1 }];
    });
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1200);
  };

  const removeFromCart = (id: number) =>
    setCart((prev) => prev.filter((i) => i.id !== id));
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#faf8f5',
        fontFamily: 'Georgia, serif',
        color: '#2a2118',
      }}
    >
      <header
        style={{
          background: '#2a2118',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 22 }}>✦</span>
          <span style={{ color: '#e8d5b7', fontSize: 20, letterSpacing: 3 }}>
            LUMIÈRE
          </span>
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Хайх..."
          style={{
            background: 'rgba(232,213,183,0.1)',
            border: '1px solid rgba(232,213,183,0.2)',
            borderRadius: 24,
            padding: '6px 16px',
            color: '#e8d5b7',
            fontSize: 13,
            outline: 'none',
            width: 140,
          }}
        />
        <button
          onClick={() => setCartOpen(true)}
          style={{
            background: '#c9a96e',
            border: 'none',
            borderRadius: 20,
            padding: '8px 16px',
            color: '#2a2118',
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          🛒 {cartCount > 0 && cartCount}
        </button>
      </header>

      <div
        style={{
          background: 'linear-gradient(135deg, #2a2118, #4a3728, #2a2118)',
          padding: '48px 24px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            color: '#c9a96e',
            letterSpacing: 6,
            fontSize: 11,
            marginBottom: 12,
          }}
        >
          ГОО САЙХНЫ ДЭЛГҮҮР
        </p>
        <h1
          style={{
            color: '#e8d5b7',
            fontSize: 36,
            fontWeight: 300,
            margin: '0 0 12px',
            letterSpacing: 2,
          }}
        >
          Гоо Сайхны <em style={{ color: '#c9a96e' }}>Нууц</em>
        </h1>
        <p
          style={{
            color: 'rgba(232,213,183,0.6)',
            fontSize: 14,
            maxWidth: 320,
            margin: '0 auto',
          }}
        >
          Таны арьсны гоо үзэсгэлэнг нээх шилдэг бүтээгдэхүүнүүд
        </p>
      </div>

      <div
        style={{
          padding: '20px 24px 0',
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '8px 18px',
              borderRadius: 20,
              border: activeCategory === cat ? 'none' : '1px solid #d4c4a8',
              background: activeCategory === cat ? '#2a2118' : 'white',
              color: activeCategory === cat ? '#e8d5b7' : '#6b5a47',
              cursor: 'pointer',
              fontSize: 12,
              whiteSpace: 'nowrap',
              fontFamily: 'inherit',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: 16,
          padding: 24,
        }}
      >
        {filtered.map((product) => (
          <div
            key={product.id}
            style={{
              background: 'white',
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(42,33,24,0.08)',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, #faf0e6, #f5e6d3)',
                height: 140,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                fontSize: 52,
              }}
            >
              {product.emoji}
              {product.badge && (
                <span
                  style={{
                    position: 'absolute',
                    top: 10,
                    left: 10,
                    background: badgeColors[product.badge] || '#c9a96e',
                    color: 'white',
                    fontSize: 9,
                    padding: '3px 8px',
                    borderRadius: 10,
                    fontWeight: 600,
                  }}
                >
                  {product.badge}
                </span>
              )}
            </div>
            <div style={{ padding: '12px 14px 14px' }}>
              <p
                style={{
                  fontSize: 10,
                  color: '#c9a96e',
                  letterSpacing: 1,
                  margin: '0 0 4px',
                  textTransform: 'uppercase',
                }}
              >
                {product.category}
              </p>
              <h3
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  margin: '0 0 4px',
                  color: '#2a2118',
                }}
              >
                {product.name}
              </h3>
              <p style={{ fontSize: 11, color: '#9b8878', margin: '0 0 10px' }}>
                {product.description}
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 700 }}>
                  {product.price.toLocaleString()}₮
                </span>
                <button
                  onClick={() => addToCart(product)}
                  style={{
                    background: added === product.id ? '#7eb8a4' : '#2a2118',
                    color: added === product.id ? 'white' : '#c9a96e',
                    border: 'none',
                    borderRadius: 10,
                    padding: '7px 12px',
                    fontSize: 11,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontWeight: 600,
                  }}
                >
                  {added === product.id ? '✓' : '+ Сагс'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cartOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(42,33,24,0.5)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
          onClick={() => setCartOpen(false)}
        >
          <div
            style={{
              background: 'white',
              width: 'min(360px, 90vw)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                background: '#2a2118',
                padding: '20px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3 style={{ color: '#e8d5b7', margin: 0, fontWeight: 300 }}>
                Захиалга
              </h3>
              <button
                onClick={() => setCartOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#e8d5b7',
                  cursor: 'pointer',
                  fontSize: 18,
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
              {cart.length === 0 ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '60px 20px',
                    color: '#9b8878',
                  }}
                >
                  🛒 Сагс хоосон
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: 12,
                      marginBottom: 16,
                      padding: 12,
                      background: '#faf8f5',
                      borderRadius: 12,
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        background: '#f5e6d3',
                        borderRadius: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                      }}
                    >
                      {item.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>
                        {item.name}
                      </p>
                      <p
                        style={{
                          margin: '2px 0 0',
                          fontSize: 12,
                          color: '#c9a96e',
                        }}
                      >
                        {item.price.toLocaleString()}₮ × {item.qty}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#c9a96e',
                        cursor: 'pointer',
                        fontSize: 16,
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div style={{ padding: 20, borderTop: '1px solid #e8d5b7' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 16,
                  }}
                >
                  <span style={{ color: '#6b5a47' }}>Нийт</span>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>
                    {total.toLocaleString()}₮
                  </span>
                </div>
                <button
                  style={{
                    width: '100%',
                    background: '#2a2118',
                    color: '#c9a96e',
                    border: 'none',
                    borderRadius: 12,
                    padding: 16,
                    fontSize: 14,
                    cursor: 'pointer',
                    letterSpacing: 2,
                    fontWeight: 600,
                  }}
                >
                  ЗАХИАЛГА ӨГӨХ ✦
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
