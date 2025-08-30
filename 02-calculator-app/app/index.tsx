import { View, Text } from "react-native";
import React from "react";
import { Slot } from "expo-router";
import { globalStyles } from "@/styles/global-styles";
import ThemeText from "@/components/ThemeText";
import CalculatorButton from "@/components/CalculatorButton";
import { Colors } from "@/constants/Colors";
import { useCalculator } from "@/hooks/useCalculator";

export default function index() {
  const {
    formula,
    buildNumber,
    number,
    prevNumber,
    clean,
    toggleSign,
    deleteLast,
    divideOperation,
    MultipyOperation,
    subtractOperation,
    addOperation,
  } = useCalculator();

  return (
    <View style={globalStyles.CalculatorContainer}>
      {/*Results */}
      <View>
        <ThemeText variant="h1">{formula}</ThemeText>
        {formula === prevNumber 
        ?  (
            <ThemeText></ThemeText>
        )
        :(
          <ThemeText>{prevNumber}</ThemeText>
        )}
      </View>
      {/*Button Row */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="C"
          blackText
          color={Colors.lightGray}
          backgroundColor={Colors.lightGray}
          onPress={() => clean()}
        />
        <CalculatorButton
          label="+/-"
          blackText
          color={Colors.lightGray}
          backgroundColor={Colors.lightGray}
          onPress={() => toggleSign()}
        />
        <CalculatorButton
          label="DEL"
          blackText
          color={Colors.lightGray}
          backgroundColor={Colors.lightGray}
          onPress={() => deleteLast()}
        />
        <CalculatorButton
          label="÷"
          color={Colors.lightGray}
          backgroundColor={Colors.orange}
          onPress={() => divideOperation()}
        />
      </View>
      {/*Button Row */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="7"
          color={Colors.lightGray}
          onPress={() => buildNumber("7")}
        />
        <CalculatorButton
          label="8"
          color={Colors.lightGray}
          onPress={() => buildNumber("8")}
        />
        <CalculatorButton
          label="9"
          color={Colors.lightGray}
          onPress={() => buildNumber("9")}
        />
        <CalculatorButton
          label="x"
          color={Colors.lightGray}
          backgroundColor={Colors.orange}
          onPress={() => MultipyOperation()}
        />
      </View>
      {/*Button Row */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="4"
          color={Colors.lightGray}
          onPress={() => buildNumber("4")}
        />
        <CalculatorButton
          label="5"
          color={Colors.lightGray}
          onPress={() => buildNumber("5")}
        />
        <CalculatorButton
          label="6"
          color={Colors.lightGray}
          onPress={() => buildNumber("6")}
        />
        <CalculatorButton
          label="-"
          color={Colors.lightGray}
          backgroundColor={Colors.orange}
          onPress={() => subtractOperation()}
        />
      </View>
      {/*Button Row */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="1"
          color={Colors.lightGray}
          onPress={() => buildNumber("1")}
        />
        <CalculatorButton
          label="2"
          color={Colors.lightGray}
          onPress={() => buildNumber("2")}
        />
        <CalculatorButton
          label="3"
          color={Colors.lightGray}
          onPress={() => buildNumber("3")}
        />
        <CalculatorButton
          label="+"
          color={Colors.lightGray}
          backgroundColor={Colors.orange}
          onPress={() => addOperation()}
        />
      </View>
      {/*Button Row */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="0"
          color={Colors.lightGray}
          doublesize
          onPress={() => buildNumber("0")}
        />
        <CalculatorButton
          label="."
          color={Colors.lightGray}
          onPress={() => console.log(".")}
        />
        <CalculatorButton
          label="="
          color={Colors.lightGray}
          onPress={() => console.log("=")}
        />
      </View>
    </View>
  );
}
