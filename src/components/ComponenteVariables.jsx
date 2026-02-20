function ComponenteVariables() {
  const nombre = "Juan";
  const apellido = "Pérez";
  const edad = 25;
  const ciudad = "Madrid";
  const profesion = "Desarrollador React";

  return (
    <div>
      <h1>Componente con Variables</h1>
      <p>Nombre: {nombre}</p>
      <p>Apellido: {apellido}</p>
      <p>Edad: {edad} años</p>
      <p>Ciudad: {ciudad}</p>
      <p>Profesión: {profesion}</p>
      <h2>Información Completa:</h2>
      <p>{nombre} {apellido} es un {profesion} de {edad} años que vive en {ciudad}</p>
    </div>
  );
}

export default ComponenteVariables;
