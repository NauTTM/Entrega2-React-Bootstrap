// Importamos lo necesario 
import { useState } from "react";
import OperationButtons from "./OperationButtons";
import Result from "./Result";
import { Container, Form } from "react-bootstrap"; // Componente de disemo React-Bootstrap

// Arrancamos la funcion Calculator
function Calculator() {

  const [a, setA] = useState(""); // Estado valor A
  const [b, setB] = useState(""); // Estado valor B
  const [operation, setOperation] = useState(null); // Estado de la operacion selecionada

  // Funcion que calcula el restultado en funcion de A, B y la operacion
  const calculateResult = () => {

    // Convertir la entrada de string a numer
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    // Error si el numero no es valido
    if (isNaN(numA) || isNaN(numB)) return "";

    // Calculos segun la operacion activa
    switch (operation) {
      case "+":
        return numA + numB; // Suma
      case "-":
        return numA - numB; // Resta
      case "*":
        return numA * numB; // Multiplicacion
      case "/":
        return numB !== 0 ? numA / numB : "Error"; // Division evitando dividir entre 0
      default:
        return "";
    }
  };

  // Componente de pantalla
  return (
    /*Contenedor principal */
    <Container className="mt-5">
      
      {/*Input para e valor de A*/}
      <Form.Group className="mb-3">
        <Form.Label>Valor A</Form.Label>
        <Form.Control
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
      </Form.Group>

      {/*Input para e valor de B*/}
      <Form.Group className="mb-3">
        <Form.Label>Valor B</Form.Label>
        <Form.Control
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </Form.Group>

      {/*Botones de operacion*/}
      <OperationButtons
        operation={operation}
        setOperation={setOperation}
      />

      {/*Componente que muestra el restultado calculado*/}
      <Result result={calculateResult()} />

    </Container>
  );
}

export default Calculator;
