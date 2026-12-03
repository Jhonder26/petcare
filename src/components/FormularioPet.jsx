
import { useState } from 'react'

const formularioVazio = {
  nomePet: '',
  especie: '',
  raca: '',
  idade: '',
  tutor: '',
  telefone: '',
  dataConsulta: ''
}

function FormularioPet({ onSalvar, petEditando, onCancelar }) {
  const [dados, setDados] = useState(() => {
    if (petEditando) {
      return {
        nomePet: petEditando.nomePet,
        especie: petEditando.especie,
        raca: petEditando.raca,
        idade: petEditando.idade,
        tutor: petEditando.tutor,
        telefone: petEditando.telefone,
        dataConsulta: petEditando.dataConsulta
      }
    }

    return formularioVazio
  })

  const [erro, setErro] = useState('')

  function handleChange(evento) {
    const { name, value } = evento.target
    setDados({ ...dados, [name]: value })
  }

  function validar() {
    if (dados.nomePet.trim() === '') {
      return 'Informe o nome do pet.'
    }

    if (dados.especie === '') {
      return 'Selecione a espécie.'
    }

    if (dados.idade === '' || Number(dados.idade) < 0) {
      return 'Informe uma idade válida.'
    }

    if (dados.tutor.trim() === '') {
      return 'Informe o nome do tutor.'
    }

    const somenteNumeros = dados.telefone.replace(/\D/g, '')

    if (somenteNumeros.length < 10) {
      return 'O telefone deve ter pelo menos 10 dígitos.'
    }

    if (dados.dataConsulta === '') {
      return 'Informe a data da consulta.'
    }

    return ''
  }

  function handleSubmit(evento) {
    evento.preventDefault()

    const mensagem = validar()

    if (mensagem !== '') {
      setErro(mensagem)
      return
    }

    onSalvar({ ...dados, idade: Number(dados.idade) })
    setDados(formularioVazio)
    setErro('')
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>
        {petEditando ? 'Editar paciente' : 'Novo paciente'}
      </h2>

      <label htmlFor="nomePet">Nome do pet</label>
      <input
        id="nomePet"
        name="nomePet"
        type="text"
        value={dados.nomePet}
        onChange={handleChange}
      />

      <label htmlFor="especie">Espécie</label>
      <select
        id="especie"
        name="especie"
        value={dados.especie}
        onChange={handleChange}
      >
        <option value="">Selecione</option>
        <option value="Cão">Cão</option>
        <option value="Gato">Gato</option>
        <option value="Outro">Outro</option>
      </select>

      <label htmlFor="raca">Raça</label>
      <input
        id="raca"
        name="raca"
        type="text"
        value={dados.raca}
        onChange={handleChange}
      />

      <label htmlFor="idade">Idade (anos)</label>
      <input
        id="idade"
        name="idade"
        type="number"
        min="0"
        value={dados.idade}
        onChange={handleChange}
      />

      <label htmlFor="tutor">Nome do tutor</label>
      <input
        id="tutor"
        name="tutor"
        type="text"
        value={dados.tutor}
        onChange={handleChange}
      />

      <label htmlFor="telefone">Telefone do tutor</label>
      <input
        id="telefone"
        name="telefone"
        type="tel"
        value={dados.telefone}
        onChange={handleChange}
      />

      <label htmlFor="dataConsulta">Data da consulta</label>
      <input
        id="dataConsulta"
        name="dataConsulta"
        type="date"
        value={dados.dataConsulta}
        onChange={handleChange}
      />

      {erro && <p className="erro">{erro}</p>}

      <button type="submit">
        {petEditando ? 'Salvar alterações' : 'Cadastrar'}
      </button>

      {petEditando && (
        <button
          type="button"
          className="botao-cancelar"
          onClick={onCancelar}
        >
          Cancelar edição
        </button>
      )}
    </form>
  )
}

export default FormularioPet
