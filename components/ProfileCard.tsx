import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import { s, vs } from "react-native-size-matters";

interface ProfileCardProps {
  onEdit?: () => void;
};

const ProfileCard: React.FC<ProfileCardProps> = ({ onEdit }) => {
  return (
    <View style={styles.card}>
      <Image style={styles.avatar} source={{uri: "https://randomuser.me/api/portraits/men/27.jpg"}} />
      <Text style={styles.name}>Yusif Xankisiyev</Text>
      <Text style={styles.desc}>Developer</Text>

      <Pressable style={styles.button} onPress={onEdit}>
        <AntDesign name="edit" size={s(18)} color="black" />
        <Text style={styles.btntext}>Profile Duzenle</Text>
      </Pressable>
    </View>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#8d8080",
    padding: s(16),
    alignItems: "center",
  },
  avatar: {
    width: s(100),
    height: s(100),
    borderRadius: s(50),
    marginBottom: vs(12),
  },
  name: {
    fontSize: s(20),
    fontWeight: 600,
  },
  desc: {
    fontSize: s(12),
    color: "#555",
    marginVertical: vs(4),
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(5),
    backgroundColor: "#cbc1c1",
    borderRadius: s(8),
    marginTop: vs(8),
    padding: s(8),
  },
  btntext: {
    color: "#fff",
  },
});
