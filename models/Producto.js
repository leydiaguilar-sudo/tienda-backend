const obtenerProductos = (callback) => {
  connection.query('SELECT * FROM productos', (error, results) => {
    if (error) {
      console.log('Error en la consulta:', error);  // Aquí imprimes el error
      return callback(error);
    }
    callback(null, results);
  });
};
