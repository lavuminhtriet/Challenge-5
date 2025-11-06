import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const buttons = [
    "1", "2", "3", "/",
    "4", "5", "6", "-",
    "7", "8", "9", "X",
    ".", "0", "%", "+"
  ];

  const handlePress = (value) => {
    if (value === "X") value = "*";
    if (value === "÷") value = "/";
    setInput((prev) => prev + value);
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleAnswer = () => {
    try {
      const expression = input.replace(/%/g, "/100");
      const evalResult = eval(expression);
      setResult(evalResult.toString());
    } catch {
      setResult("Error");
    }
  };

  return (
    <View style={styles.container}>
      {/* Tiêu đề */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Calculator</Text>
      </View>

      {/* Hiển thị kết quả */}
      <View style={styles.display}>
        <Text style={styles.input}>{input || "0"}</Text>
        <Text style={styles.result}>{result ? `= ${result}` : ""}</Text>
      </View>

      {/* Hàng Delete và Answer */}
      <View style={styles.topButtons}>
        <TouchableOpacity style={[styles.button, styles.topButton]} onPress={handleDelete}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.topButton]} onPress={handleAnswer}>
          <Text style={styles.buttonText}>Answer</Text>
        </TouchableOpacity>
      </View>

      {/* Bàn phím */}
      <View style={styles.keyboard}>
        {buttons.map((btn, i) => (
          <TouchableOpacity
            key={i}
            style={[
              styles.button,
              (btn === "/" || btn === "-" || btn === "X" || btn === "÷")
                ? styles.operatorButton
                : styles.numberButton
            ]}
            onPress={() => handlePress(btn)}
          >
            <Text style={styles.buttonText}>{btn}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 50,
  },
  header: {
    backgroundColor: "#00bfa5",
    width: "90%",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 15,
  },
  headerText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  display: {
    width: "90%",
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 15,
    alignItems: "flex-end",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  input: {
    fontSize: 26,
    color: "#333",
  },
  result: {
    fontSize: 22,
    color: "#888",
    marginTop: 5,
  },
  topButtons: {
    flexDirection: "row",
    width: "90%",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  topButton: {
    backgroundColor: "#42a5f5",
    width: "48%",
  },
  keyboard: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "90%",
    justifyContent: "space-between",
  },
  button: {
    width: "22%",
    paddingVertical: 20,
    borderRadius: 5,
    marginVertical: 6,
    alignItems: "center",
  },
  numberButton: {
    backgroundColor: "#1976d2",
  },
  operatorButton: {
    backgroundColor: "#4dd0e1",
  },
  buttonText: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "600",
  },
});
