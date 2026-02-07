import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import { s, vs } from "react-native-size-matters";

const ProfileButtons = () => {
  return (
    <View style={styles.buttonsContainer}>
      <TouchableOpacity style={[styles.button, { backgroundColor: "orange" }]}>
        <Entypo name="share" size={s(14)} color="white" />
        <Text style={styles.btnText}>Share</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: "green" }]}>
        <AntDesign name="like" size={s(14)} color="white" />
        <Text style={styles.btnText}>Like</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: "black" }]}>
        <AntDesign name="save" size={s(14)} color="white" />
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: "red" }]}>
        <AntDesign name="close" size={s(14)} color="white" />
        <Text style={styles.btnText}>Exit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileButtons;

const styles = StyleSheet.create({
  buttonsContainer: {
    marginTop: vs(8),
    alignItems: "center",
    gap: vs(5),
  },
  button: {
    width: "98%",
    flexDirection: "row",
    gap: s(5),
    justifyContent: "center",
    alignItems: "center",
    padding: s(10),
    borderRadius: s(8),
  },
  btnText: {
    fontSize: s(12),
    fontWeight: "bold",
    color: "#fff",
  },
});
