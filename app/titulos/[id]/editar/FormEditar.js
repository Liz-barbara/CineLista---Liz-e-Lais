'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { editarTitulo } from '@/app/actions';

export default function FormEditar({ titulo }) {
  const editarComId = editarTitulo.bind(null, titulo.id);
  const [state, formAction, isPending] = useActionState(editarComId, { erro: null });

  return (
    <>
      {state?.erro && <p className="erro">{state.erro}</p>}

      <form action={formAction} className="formulario">
        <label>
          Nome *
          <input type="text" name="nome" defaultValue={titulo.nome} />
        </label>

        <label>
          Tipo *
          <select name="tipo" defaultValue={titulo.tipo}>
            <option value="filme">Filme</option>
            <option value="serie">Série</option>
          </select>
        </label>

        <label>
          Gênero *
          <input type="text" name="genero" defaultValue={titulo.genero} />
        </label>

        <label>
          Ano *
          <input type="number" name="ano" defaultValue={titulo.ano} />
        </label>

        <label>
          Nota (0 a 10)
          <input type="number" name="nota" step="0.1" defaultValue={titulo.nota ?? ''} />
        </label>

        <label className="checkbox-label">
          <input type="checkbox" name="assistido" defaultChecked={titulo.assistido} />
          Já assisti este título
        </label>

        <div className="form-acoes">
          <button type="submit" className="btn btn-primario" disabled={isPending}>
            {isPending ? 'Atualizando...' : 'Atualizar'}
          </button>
          <Link href="/" className="btn btn-secundario">
            Cancelar
          </Link>
        </div>
      </form>
    </>
  );
}
