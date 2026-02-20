import bancos from '../data/bancos';

function ComponenteBancos() {
  return (
    <div>
      <h1>Lista de Bancos</h1>
      <p>Total de bancos: {bancos.length}</p>
      
      <table border="1" cellPadding="10" style={{ marginTop: '20px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>País</th>
          </tr>
        </thead>
        <tbody>
          {bancos.map((banco) => (
            <tr key={banco.id}>
              <td>{banco.id}</td>
              <td>{banco.name}</td>
              <td>{banco.country}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Bancos por País:</h2>
      <ul>
        {bancos.map((banco) => (
          <li key={banco.id}>
            {banco.name} - {banco.country}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ComponenteBancos;
