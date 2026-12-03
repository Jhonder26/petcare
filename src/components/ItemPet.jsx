
function formatarData(dataISO) {
  const [ano, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}/${ano}`
}

function ItemPet({
  pet,
  onExcluir,
  onAlternarAtendimento,
  onEditar
}) {
  return (
    <li className={`card ${pet.atendido ? 'atendido' : ''}`}>
      <h3>{pet.nomePet}</h3>

      <p><strong>Espécie:</strong> {pet.especie}</p>

      <p><strong>Raça:</strong> {pet.raca || 'SRD'}</p>

      <p><strong>Idade:</strong> {pet.idade} ano(s)</p>

      <p><strong>Tutor:</strong> {pet.tutor}</p>

      <p><strong>Telefone:</strong> {pet.telefone}</p>

      <p><strong>Consulta:</strong> {formatarData(pet.dataConsulta)}</p>

      <p>
        <strong>Situação: </strong>
        {pet.atendido ? 'Atendido' : 'Aguardando atendimento'}
      </p>

      <label>
        <input
          type="checkbox"
          checked={pet.atendido}
          onChange={() => onAlternarAtendimento(pet.id)}
        />
        Atendimento realizado
      </label>

      <button
        type="button"
        className="botao-editar"
        onClick={() => onEditar(pet)}
      >
        Editar
      </button>

      <button
        type="button"
        className="botao-excluir"
        onClick={() => onExcluir(pet.id)}
      >
        Excluir
      </button>
    </li>
  )
}

export default ItemPet
