import Link from 'next/link';
import { sql } from '@/lib/db';
import { excluirTitulo, alternarAssistido } from './actions';

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const filtro = params?.tipo || 'todos';

  let titulos;
  if (filtro === 'filme' || filtro === 'serie') {
    titulos = await sql`
      SELECT * FROM titulos
      WHERE tipo = ${filtro}
      ORDER BY criado_em DESC
    `;
  } else {
    titulos = await sql`
      SELECT * FROM titulos
      ORDER BY criado_em DESC
    `;
  }

  return (
    <main className="container">
      <header className="topo">
        <h1>CineLista</h1>
        <Link href="/titulos/novo" className="btn btn-primario">
          + Novo Título
        </Link>
      </header>

      <nav className="filtros">
        <Link href="/?tipo=todos" className={filtro === 'todos' ? 'ativo' : ''}>
          Todos
        </Link>
        <Link href="/?tipo=filme" className={filtro === 'filme' ? 'ativo' : ''}>
          Filmes
        </Link>
        <Link href="/?tipo=serie" className={filtro === 'serie' ? 'ativo' : ''}>
          Séries
        </Link>
      </nav>

      {titulos.length === 0 ? (
        <p className="vazio">Nenhum título encontrado.</p>
      ) : (
        <div className="grid">
          {titulos.map((item) => (
            <article key={item.id} className={`card ${item.assistido ? 'assistido' : ''}`}>
              <div className="card-header">
                <span className="badge">{item.tipo === 'filme' ? 'Filme' : 'Série'}</span>
                <span className="nota">★ {item.nota ?? 'S/N'}</span>
              </div>

              <h2>{item.nome}</h2>
              <p className="meta">
                {item.genero} • {item.ano}
              </p>

              <div className="acoes">
                <form action={alternarAssistido}>
                  <input type="hidden" name="id" value={item.id} />
                  <input type="hidden" name="assistido" value={String(item.assistido)} />
                  <button type="submit" className="btn btn-secundario">
                    {item.assistido ? '✓ Assistido' : 'Marcar assistido'}
                  </button>
                </form>

                <Link href={`/titulos/${item.id}/editar`} className="btn btn-editar">
                  Editar
                </Link>

                <form action={excluirTitulo}>
                  <input type="hidden" name="id" value={item.id} />
                  <button type="submit" className="btn btn-perigo">
                    Excluir
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
