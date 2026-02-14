import React, { useState } from "react";
import LiquidEther from "./LiquidEther";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import InputBox from "./components/InputBox";


function ConverterUI() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = currencyInfo ? Object.keys(currencyInfo) : [];

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    if (!currencyInfo[to]) return;
    setConvertedAmount((amount * currencyInfo[to]).toFixed(2));
  };

  if (options.length === 0) {
  return (
    <div className="absolute inset-0 flex justify-center items-center text-white">
      Loading currencies...
    </div>
    );
  } 

  return (
    <div className="absolute inset-0 flex justify-center items-center z-10 px-4">
      <div className="w-full max-w-md border border-white/40 rounded-xl p-6 backdrop-blur-md bg-white/20 shadow-2xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >

          <div className="w-full mb-2">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setFrom(currency)}
              selectCurrency={from}
              onAmountChange={(amount) => setAmount(amount)}
            />
          </div>

          <div className="relative w-full h-2 my-4">
            <button
              type="button"
              onClick={swap}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2 border-white rounded-md bg-violet-900 hover:bg-indigo-700 transition text-white px-4 py-1 text-sm  shadow-md"
            >
              swap
            </button>
          </div>

          <div className="w-full mb-4">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setTo(currency)}
              selectCurrency={to}
              amountDisable
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-900 hover:bg-violet-700 transition text-white px-4 py-3 rounded-lg font-semibold"
          >
            Convert {from.toUpperCase()} → {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

/* -------------------- MAIN APP -------------------- */
const App = () => {
  return (
    <div className="w-full h-screen relative bg-black overflow-hidden">

      {/* Background Animation */}
      <div className="absolute inset-0 z-0">
        <LiquidEther
          colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
          mouseForce={20}
          cursorSize={100}
          isViscous
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* Converter UI */}
      <ConverterUI />

    </div>
  );
};

export default App;
