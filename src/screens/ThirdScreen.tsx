import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useRoute } from "@react-navigation/native";

const ThirdScreen = () => {
  const {name, params} = useRoute<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Üçüncü Ekran</Text>
      <Text>{name}</Text>
      <Text>{params?.name}</Text>
    </View>
  );
};

export default ThirdScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "blue",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
