import { MouseEvent, useState } from 'react';
import Operator from '../interfaces/operator';

export default function Calculator() {
  // Controlled forms; store the state with useState
  const [result, setResult] = useState(0);
  const [input, setInput] = useState('');

  //   Display potential errors
  const [error, setError] = useState('');

  //   A switch statements makes the code more DRY than using multiple functions.
  const operate = (operator: Operator, a: number, b: number) => {
    switch (operator) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return a / b;
    }
  };

  const changeResult = (operator: Operator, b: string) => {
    // Handle errors and display them
    try {
      const numberB = parseFloat(b);

      //   Check for invalid input
      if (isNaN(numberB)) throw new Error('Invalid number.');

      if (numberB === 0 && operator === '/') {
        throw new Error('Cannot divide by zero.');
      }

      setResult((a) => operate(operator, a, numberB));
    } catch (error) {
      setError((error as Error).message);
    }
  };

  //  Handle click events of the operation buttons. This uses the currying function pattern; it returns a function to handle the event.
  const handleOperationClick =
    (operator: Operator) => (event: MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      setError('');
      changeResult(operator, input);
    };

  //   Clear the result
  const clearResult = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setError('');
    setResult(0);
  };

  //   Clear the input
  const clearInput = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setError('');
    setInput('');
  };

  return (
    <main className="p-10">
      <p
        className={error && 'mb-2 rounded-md bg-red-100 px-4 py-2 text-red-700'}
      >
        {error}
      </p>

      <p className="mb-4">
        Result: <span className="font-bold">{result}</span>
      </p>

      <input
        type="number"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Enter a number"
        className="mb-4 w-[28rem] rounded-md px-4 py-2 text-center outline-none ring ring-slate-300 transition-all duration-300 focus:ring-sky-700"
      />

      <div className="mx-auto grid w-[28rem] grid-cols-4 place-content-center place-items-center gap-2">
        {/* We use the currying function pattern in the onClick handler to make the code cleaner and more DRY. We are allowed to call the function in the event handler because the return value is a function.  */}
        {/* See https://stackoverflow.com/questions/62514396/advantages-and-understanding-of-using-currying-function-pattern-in-onclick-event */}
        <button
          type="button"
          onClick={handleOperationClick('+')}
          disabled={!input}
          className="operation-btn"
        >
          Add
        </button>
        <button
          type="button"
          onClick={handleOperationClick('-')}
          disabled={!input}
          className="operation-btn"
        >
          Subtract
        </button>
        <button
          type="button"
          onClick={handleOperationClick('*')}
          disabled={!input}
          className="operation-btn"
        >
          Multiply
        </button>
        <button
          type="button"
          onClick={handleOperationClick('/')}
          disabled={!input || input === '0'}
          className="operation-btn"
        >
          Divide
        </button>

        <button type="button" className="clear-btn" onClick={clearInput}>
          Reset Input
        </button>
        <button type="button" className="clear-btn" onClick={clearResult}>
          Reset Result
        </button>
      </div>
    </main>
  );
}
