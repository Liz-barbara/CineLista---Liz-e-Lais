'use server';

import { sql } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

function validarDados(formData) {
  const nome = formData.get('nome')?.trim();
  const tipo = formData.get('tipo');
  const genero = formData.get('genero')?.trim();
  const anoStr = formData.get('ano');
  const notaStr = formData.get('nota');

  if (!nome) {
    return { erro: 'O nome do título é obrigatório.' };
  }
  if (tipo !== 'filme' && tipo !== 'serie') {
    return { erro: 'Selecione um tipo válido (Filme ou Série).' };
  }
  if (!genero) {
    return { erro: 'O gênero é obrigatório.' };
  }

  const ano = Number(anoStr);
  const anoAtual = new Date().getFullYear() + 2;
  if (!anoStr || Number.isNaN(ano) || ano < 1888 || ano > anoAtual) {
    return { erro: `Informe um ano válido entre 1888 e ${anoAtual}.` };
  }

  let nota = null;
  if (notaStr !== '' && notaStr !== null) {
    nota = Number(notaStr);
    if (Number.isNaN(nota) || nota < 0 || nota > 10) {
      return { erro: 'A nota deve ser um número entre 0 e 10.' };
    }
  }

  return { dados: { nome, tipo, genero, ano, nota } };
}

export async function criarTitulo(prevState, formData) {
  const validacao = validarDados(formData);
  if (validacao.erro) {
    return { erro: validacao.erro };
  }

  const { nome, tipo, genero, ano, nota } = validacao.dados;

  await sql`
    INSERT INTO titulos (nome, tipo, genero, ano, nota)
    VALUES (${nome}, ${tipo}, ${genero}, ${ano}, ${nota})
  `;

  revalidatePath('/');
  redirect('/');
}

export async function editarTitulo(id, prevState, formData) {
  const validacao = validarDados(formData);
  if (validacao.erro) {
    return { erro: validacao.erro };
  }

  const { nome, tipo, genero, ano, nota } = validacao.dados;
  const assistido = formData.get('assistido') === 'on';

  await sql`
    UPDATE titulos
    SET nome = ${nome},
        tipo = ${tipo},
        genero = ${genero},
        ano = ${ano},
        nota = ${nota},
        assistido = ${assistido}
    WHERE id = ${id}
  `;

  revalidatePath('/');
  redirect('/');
}

export async function excluirTitulo(formData) {
  const id = formData.get('id');
  await sql`DELETE FROM titulos WHERE id = ${id}`;
  revalidatePath('/');
}

export async function alternarAssistido(formData) {
  const id = formData.get('id');
  const atual = formData.get('assistido') === 'true';
  await sql`UPDATE titulos SET assistido = ${!atual} WHERE id = ${id}`;
  revalidatePath('/');
}
