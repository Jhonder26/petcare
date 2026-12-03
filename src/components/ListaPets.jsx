
import ItemPet from './ItemPet'

function ListaPets({
  pets,
  onExcluir,
  onAlternarAtendimento,
  onEditar
}) {
  if (pets.length === 0) {
    return <p className="vazio">Nenhum paciente cadastrado.</p>
  }

  return (
    <ul className="lista">
      {pets.map((pet) => (
        <ItemPet
          key={pet.id}
          pet={pet}
          onExcluir={onExcluir}
          onAlternarAtendimento={onAlternarAtendimento}
          onEditar={onEditar}
        />
      ))}
    </ul>
  )
}

export default ListaPets
