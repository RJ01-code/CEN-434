import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const HomeScreen = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handlePress = (value: string) => {
    if (value === "AC") {
      setInput("");
      setResult("");
    } else if (value === "⌫") {
      setInput(input.slice(0, -1));
    } else if (value === "=") {
      if (!input) return;
      try {
        const sanitized = input.replace(/[^-+/*0-9.]/g, '');
        const calc = new Function(`return ${sanitized}`)();
        setResult(Number.isFinite(calc) ? parseFloat(calc.toFixed(8)).toString() : "Error");
      } catch {
        setResult("Error");
      }
    } else {
      const operators = ["+", "-", "*", "/"];
      if (operators.includes(value) && operators.includes(input.slice(-1))) {
        setInput(input.slice(0, -1) + value);
      } else {
        setInput(input + value);
      }
    }
  };

  const buttons = [
    ["AC", "⌫", "%", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <View style={styles.pageWrapper}>
      <View style={styles.calculatorCard}>
        {/* Display Section */}
        <View style={styles.display}>
          <Text style={styles.inputHint}>Expression</Text>
          <Text style={styles.inputText} numberOfLines={1}>{input || "0"}</Text>
          <Text style={styles.resultText}>{result}</Text>
        </View>

        {/* Buttons Grid */}
        <View style={styles.grid}>
          {buttons.map((row, i) => (
            <View key={i} style={styles.row}>
              {row.map((btn) => (
                <TouchableOpacity
                  key={btn}
                  onPress={() => handlePress(btn)}
                  style={[
                    styles.btn,
                    btn === "=" ? styles.btnEqual : 
                    ["/", "*", "-", "+"].includes(btn) ? styles.btnOp : 
                    ["AC", "⌫", "%"].includes(btn) ? styles.btnSpecial : styles.btnNum,
                    btn === "0" && { flex: 2.15 }
                  ]}
                >
                  <Text style={[styles.btnText, (btn === "=" || ["/", "*", "-", "+"].includes(btn)) && styles.textWhite]}>
                    {btn}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pageWrapper: {
    flex: 1,
    backgroundColor: "#F3F4F6", // Light grey background like MacOS
    justifyContent: "center",
    alignItems: "center",
  },
  calculatorCard: {
    width: 360, // Fixed width for 14" laptop screens
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    // Professional drop shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  display: {
    height: 140,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    marginBottom: 20,
  },
  inputHint: {
    fontSize: 12,
    color: "#9CA3AF",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  inputText: {
    fontSize: 32,
    color: "#1F2937",
    fontWeight: "300",
  },
  resultText: {
    fontSize: 24,
    color: "#6366F1", // Indigo accent
    fontWeight: "600",
    marginTop: 4,
    height: 30,
  },
  grid: {
    gap: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  btn: {
    flex: 1,
    height: 65,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    transition: "0.2s",
  },
  btnNum: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  btnOp: {
    backgroundColor: "#6366F1",
  },
  btnSpecial: {
    backgroundColor: "#F3F4F6",
  },
  btnEqual: {
    backgroundColor: "#1F2937",
    flex: 1,
  },
  btnText: {
    fontSize: 20,
    fontWeight: "500",
    color: "#4B5563",
  },
  textWhite: {
    color: "#FFFFFF",
  },
});

export default HomeScreen;












