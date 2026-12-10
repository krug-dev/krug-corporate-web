import { Routes, Route, Link } from "react-router-dom";
import { items } from "./data/content";

function Home() {
  return (
    <>
      <header>
        <strong>NordLine</strong>
        <nav>
          <Link to="/">Главная</Link> · 
          <Link to="/more">Разделы</Link>
          
        </nav>
      </header>
      <main className="wrap">
        <h1>Инженерные решения для бизнеса</h1>
        <p>Продакшен-вёрстка на React и TypeScript: семантика, сетки, адаптив.</p>
        <button className="btn" type="button">Обсудить проект</button>
        <h2 style={{ marginTop: "3rem" }}>Избранное</h2>
        <div className="grid">
          {items.map((title) => (
            <article className="card" key={title}><h3>{title}</h3><p>Кейс из портфолио</p></article>
          ))}
        </div>
      </main>
    </>
  );
}

function More() {
  return <section className="wrap"><h2>Разделы</h2><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></section>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/more" element={<More />} />
    </Routes>
  );
}
