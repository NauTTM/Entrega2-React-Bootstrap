import { Button } from "react-bootstrap"; // Importamos React-Bootstrap

// Funcion de las operaciones que recibe la operacion seleccionada y la funcion para actualizar la operacion
function OperationButtons({ operation, setOperation }) {

  // Array con las operaciones disponibles
  const operations = ["+", "-", "*", "/"];

  return (
    <div className="mb-3">
       {/* Recorremos el array de operaciones y generamos un boton por cada una */}
      {operations.map((op) => (
        <Button
          key={op}
          variant={operation === op ? "primary" : "outline-primary"} // Cambiar el boton depende si activado o desactivado
          className="me-2" // Separamos los botones
          onClick={() => 
            setOperation(operation === op ? null : op) // Click para activar o descativar
          }
        >
          {op}
        </Button>
      ))}
    </div>
  );
}

export default OperationButtons;
