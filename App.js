import React, { useState, useEffect } from "react";
import {View,Text,StyleSheet,TouchableOpacity,Alert} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Vibration } from "react-native";

const App = () => {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(true);


  const saveCount = async (value) => {
    try {
      await AsyncStorage.setItem("counter", value.toString());
      console.log("Saved:", value);
    } catch (e) {
      console.log("Save Error", e);
    }
  };

  
  const loadCount = async () => {
    try {
      const val = await AsyncStorage.getItem("counter");
      console.log("Loaded:", val);
      if (val !== null) {
        setCount(parseInt(val));
      }
    } catch (e) {
      console.log("Load Error", e);
    }
  };

  
  useEffect(() => {
    loadCount();
  }, []);

 
  useEffect(() => {
    saveCount(count);
  }, [count]);

 
  const IncValue = () => {
    setCount((prev) => (prev < 100 ? prev + 1 : prev));
  };

 
  const DecValue = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

 
  const ResetValue = () => {
    Alert.alert("Confirm", "Reset all data?", [
      { text: "Cancel" },
      {
        text: "OK",
        onPress: () => setCount(0)
      }
    ]);
  };

  return (
    <View
      style={{
        backgroundColor: dark ? "#172b62" : "#f5f5f5",
        flex: 1
      }}
    >
      <Text style={[styles.headtxt, { color: dark ? "#fff" : "#000" }]}>
        Counter App
      </Text>

      <TouchableOpacity onPress={() => setDark(!dark)}>
        <Text style={{ color: dark ? "#fff" : "#000", marginBottom: 10 }}>
          Toggle Theme
        </Text>
      </TouchableOpacity>

      <View style={styles.showtxt}>
        <Text style={styles.showtxt2}>{count}</Text>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          disabled={count >= 100}
          onPress={IncValue}
        >
          <Text style={styles.Inctxt}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={count <= 0}
          onPress={DecValue}
        >
          <Text style={styles.dectxt}>-</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={ResetValue}>
        <Text style={styles.Resettxt}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  headtxt: {
    textAlign: "center",
    padding: 20,
    marginTop: 70,
    fontSize: 25,
    fontWeight: "bold"
  },
  showtxt: {
    backgroundColor: "#fff",
    padding: 70,
    margin: 20,
    borderRadius: 20,
    elevation: 8
  },
  showtxt2: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center"
  },
  Inctxt: {
    color: "#fff",
    fontSize: 30,
    backgroundColor: "#00da66",
    margin: 20,
    padding: 8,
    width: 100,
    textAlign: "center",
    fontWeight: "bold",
    borderRadius: 30
  },
  dectxt: {
    color: "#fff",
    fontSize: 30,
    backgroundColor: "#ed420e",
    margin: 20,
    padding: 8,
    width: 100,
    textAlign: "center",
    fontWeight: "bold",
    borderRadius: 30
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center"
  },
  Resettxt: {
    color: "#fff",
    fontSize: 30,
    backgroundColor: "#3f51f3",
    margin: 20,
    padding: 5,
    textAlign: "center",
    fontWeight: "bold",
    borderRadius: 30
  }
});