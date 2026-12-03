'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { criarTitulo } from '@/app/actions';

export default function NovoTituloPage() {
  const [state, formAction, isPending] = useActionState(criarTitulo, { erro: null });

  return (
    <main className="container">
      <h1>Cadastrar Título</h1>
      {state?.erro && <p className="erro">{state.erro}</p>}

      <form action={formAction} className="formulario">
        <label>
          Nome *
          <input type="text" name="nome" placeholder="Ex: Interestelar" />
        </label>

        <label>
          Tipo *
          <select name="tipo" defaultValue="filme">
            <option value="filme">Filme</option>
            <option value="serie">Série</option>
          </select>
        </label>

        <label>
          Gênero *
          <input type="text" name="genero" placeholder="Ex: Ficção Científica" />
        </label>

        <label>
          Ano *
          <input type="number" name="ano" placeholder="Ex: 2014" />
        </label>

        <label>
          Nota (0 a 10)
          <input type="number" name="nota" step="0.1" placeholder="Ex: 9.5" />
        </label>

        <div className="form-acoes">
          <button type="submit" className="btn btn-primario" disabled={isPending}>
            {isPending ? 'Salvando...' : 'Salvar'}
          </button>
          <Link href="/" className="btn btn-secundario">
            Cancelar
          </Link>
        </div>
      </form>
    </main>
  );
}
