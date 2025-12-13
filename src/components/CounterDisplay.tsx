import React, { useState, useEffect, memo } from "react";
import { Text, View } from "react-native";
import { appStyles } from "../styles/app"; 

interface CounterProps {
  expensiveCalc: number;
}

const CounterDisplay: React.FC<CounterProps> = memo(({ expensiveCalc }) => {
  // count state should be here to prevent the whole App from re-rendering
  const [count, setCount] = useState<number>(0);

  const [globalCounter, setGlobalCounter] = useState<number>(0);

  console.log("Only CounterDisplay rendering");


  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Interval running in CounterDisplay");
      
      setCount((prev) => prev + 1);
      setGlobalCounter((prev) => prev + 1);
    }, 1000);
    

    return () => clearInterval(interval); 
  }, []);

  return (
    <View style={appStyles.counterContainer}>
      <Text style={appStyles.counterText}>
        Count: {count} | Global: {globalCounter} 
      </Text>
      <Text style={appStyles.expensiveCalcText}>
        {/* expensiveCalc is stable and passed as a prop */}
        Expensive calc: {expensiveCalc.toFixed(2)}
      </Text>
    </View>
  );
});

export default CounterDisplay;