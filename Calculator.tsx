import { useState } from "react";
import { Button } from "@/components/ui/button";

const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

  const handleNumber = (num: string) => {
    if (shouldResetDisplay) {
      setDisplay(num);
      setShouldResetDisplay(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (shouldResetDisplay) {
      setDisplay("0.");
      setShouldResetDisplay(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setOperation(op);
    setShouldResetDisplay(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "×":
        return a * b;
      case "÷":
        return b !== 0 ? a / b : 0;
      default:
        return b;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setShouldResetDisplay(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setShouldResetDisplay(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-calculator-bg rounded-3xl p-6 shadow-[var(--shadow-calculator)] backdrop-blur-sm">
      {/* Display */}
      <div className="bg-calculator-display rounded-2xl p-6 mb-6 min-h-[100px] flex flex-col justify-end">
        <div className="text-sm text-muted-foreground mb-1 h-6">
          {previousValue !== null && operation ? `${previousValue} ${operation}` : ""}
        </div>
        <div className="text-4xl font-bold text-right break-all">
          {display}
        </div>
      </div>

      {/* Buttons Grid */}
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1 */}
        <Button
          variant="calcClear"
          size="lg"
          className="col-span-2 text-base font-semibold"
          onClick={handleClear}
        >
          AC
        </Button>
        <Button
          variant="calcOperation"
          size="lg"
          className="text-base font-semibold"
          onClick={handleBackspace}
        >
          ⌫
        </Button>
        <Button
          variant="calcOperation"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleOperation("÷")}
        >
          ÷
        </Button>

        {/* Row 2 */}
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("7")}
        >
          7
        </Button>
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("8")}
        >
          8
        </Button>
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("9")}
        >
          9
        </Button>
        <Button
          variant="calcOperation"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleOperation("×")}
        >
          ×
        </Button>

        {/* Row 3 */}
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("4")}
        >
          4
        </Button>
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("5")}
        >
          5
        </Button>
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("6")}
        >
          6
        </Button>
        <Button
          variant="calcOperation"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleOperation("-")}
        >
          −
        </Button>

        {/* Row 4 */}
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("1")}
        >
          1
        </Button>
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("2")}
        >
          2
        </Button>
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleNumber("3")}
        >
          3
        </Button>
        <Button
          variant="calcOperation"
          size="lg"
          className="text-xl font-semibold"
          onClick={() => handleOperation("+")}
        >
          +
        </Button>

        {/* Row 5 */}
        <Button
          variant="calcNumber"
          size="lg"
          className="col-span-2 text-xl font-semibold"
          onClick={() => handleNumber("0")}
        >
          0
        </Button>
        <Button
          variant="calcNumber"
          size="lg"
          className="text-xl font-semibold"
          onClick={handleDecimal}
        >
          .
        </Button>
        <Button
          variant="calcEquals"
          size="lg"
          className="text-xl font-semibold"
          onClick={handleEquals}
        >
          =
        </Button>
      </div>
    </div>
  );
};

export default Calculator;
