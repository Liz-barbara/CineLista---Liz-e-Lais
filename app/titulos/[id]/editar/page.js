import { sql } from '@/lib/db';
import { notFound } from 'next/navigation';
import FormEditar from './FormEditar';

export default async function EditarTituloPage({ params }) {
  const { id } = await params;
  const resultado = await sql`SELECT * FROM titulos WHERE id = ${id}`;

  if (resultado.length === 0) {
    notFound();
  }

  return (
    <main className="container">
      <h1>Editar Título</h1>
      <FormEditar titulo={resultado[0]} />
    </main>
  );
}
