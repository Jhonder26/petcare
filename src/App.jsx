
import { useState, useEffect } from 'react'
import FormularioPet from './components/FormularioPet'
import ListaPets from './components/ListaPets'
import './App.css'

const CHAVE = 'petcare_pacientes'

function App() {
  const [pets, setPets] = useState(() => {
    const salvos = localStorage.getItem(CHAVE)
    return salvos ? JSON.parse(salvos) : []
  })

  const [petEditando, setPetEditando] = useState(null)
  const [busca, setBusca] = useState('')

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(pets))
  }, [pets])

  function adicionarPet(novoPet) {
    const pet = {
      ...novoPet,
      id: Date.now(),
      atendido: false
    }

    setPets([...pets, pet])
  }

  function excluirPet(id) {
    const confirmar = window.confirm(
      'Deseja realmente excluir este paciente?'
    )

    if (confirmar) {
      setPets(pets.filter((pet) => pet.id !== id))

      if (petEditando?.id === id) {
        setPetEditando(null)
      }
    }
  }

  function alternarAtendimento(id) {
    setPets(pets.map((pet) =>
      pet.id === id
        ? { ...pet, atendido: !pet.atendido }
        : pet
    ))
  }

  function editarPet(pet) {
    setPetEditando(pet)
  }

  function cancelarEdicao() {
    setPetEditando(null)
  }

  function salvarPet(dados) {
    if (petEditando) {
      setPets(pets.map((pet) =>
        pet.id === petEditando.id
          ? {
              ...pet,
              ...dados,
              id: pet.id,
              atendido: pet.atendido
            }
          : pet
      ))

      setPetEditando(null)
    } else {
      adicionarPet(dados)
    }
  }

  const termoBusca = busca.trim().toLowerCase()

  const petsFiltrados = pets.filter((pet) =>
    pet.nomePet.toLowerCase().includes(termoBusca) ||
    pet.tutor.toLowerCase().includes(termoBusca)
  )

  const totalPacientes = pets.length

  const totalAtendidos = pets.filter(
    (pet) => pet.atendido
  ).length

  const totalPendentes = totalPacientes - totalAtendidos

  return (
    <div className="container">
      <h1>PetCare - Cadastro de Pacientes</h1>

      <div className="contadores">
        <div className="contador contador-total">
          <h3>Total de pacientes</h3>
          <strong>{totalPacientes}</strong>
        </div>

        <div className="contador contador-atendidos">
          <h3>Atendidos</h3>
          <strong>{totalAtendidos}</strong>
        </div>

        <div className="contador contador-pendentes">
          <h3>Pendentes</h3>
          <strong>{totalPendentes}</strong>
        </div>
      </div>

      <FormularioPet
        key={petEditando ? petEditando.id : 'novo'}
        onSalvar={salvarPet}
        petEditando={petEditando}
        onCancelar={cancelarEdicao}
      />

      <h2>Pacientes cadastrados</h2>

      <div className="busca">
        <label htmlFor="busca">
          Pesquisar paciente
        </label>

        <input
          id="busca"
          type="search"
          placeholder="Buscar pelo nome do pet ou tutor..."
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
      </div>

      {pets.length > 0 && petsFiltrados.length === 0 ? (
        <p className="vazio">
          Nenhum paciente encontrado.
        </p>
      ) : (
        <ListaPets
          pets={petsFiltrados}
          onExcluir={excluirPet}
          onAlternarAtendimento={alternarAtendimento}
          onEditar={editarPet}
        />
      )}
    </div>
  )
}

export default App
