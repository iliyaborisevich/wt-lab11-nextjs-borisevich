import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Ноутбук", price: 2500 },
  { id: 2, name: "Мышь", price: 80 },
  { id: 3, name: "Клавиатура", price: 150 }
];

export default function Products() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Товары</h1>
      {products.map((product) => (
        <ProductCard key={product.id} name={product.name} price={product.price} />
      ))}
    </main>
  );
}