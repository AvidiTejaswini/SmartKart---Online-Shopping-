import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Octicons from '@expo/vector-icons/Octicons';
import Zocial from '@expo/vector-icons/Zocial';
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import React, { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const RegisterScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigation = useNavigation();
  const handleRegister = () => {
    const user = {
      name: name,
      email: email,
      password: password,
    };

    // send a POST  request to the backend API to register the user http://localhost:8081/app/Register
    axios
      .post("http://localhost:8000/register", user)
      .then((response) => {
        console.log(response.data);
        Alert.alert(
          "Registration successful",
          "You have been registered Successfully"
        );
        setName("");
        setEmail("");
        setPassword("");
      })
      .catch((error) => {
        Alert.alert(
          "Registration Error",
          "An error occurred while registering"
        );
        console.log("registration failed", error);
      });
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white", alignItems: "center" }}>
    <View>
       <Image
          style={{ width: 200, height: 130, marginTop: 30 }}
          source={{
            uri: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxIPEhUQEBIWFhIQFRYYFhcVFRUWFhMVFxoZFhsWFRUaHTQhGBsxHRcVJTEhJSorLi4uGCAzODMtOyguMisBCgoKDg0OGhAQGy0lHyUuLS0tMC8tLS0tLy0vLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBEQACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABQYDBAcCAQj/xABHEAABAwIEBAIFCAYGCwAAAAABAAIDBBEFEiExBhMiQVFhBxQycYEjQlKCkaGxwSQzYnKS0UNjc7LC4hUWFyVEU1STotLh/8QAGgEBAAMBAQEAAAAAAAAAAAAAAAECAwQFBv/EADARAQACAgEDAwEHAwUBAAAAAAABAgMREgQhMRNBUSIFFDJhcYGhI0JSJDOR0eHB/9oADAMBAAIRAxEAPwDuKAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg+EoPDpQqTeFZtDwZj4KvqK83znFOco5y9CbyUxkTze2yAq0WiVotD2rLCAgICAgICAgICAgICAgICAgFBqSV7QS0Bzi3fKxzgD4XAtdRtlOasTrv+0NObiCFntnL+85jf7zlaImfZHrR8S2KfFopNQ7Txt0/xjp+9R48pjNWW2+Syra2l5tpV+I8VmZII42uN2g9IOup2sPJceaL3ntbUPH67qctbxWkSiTVVo15Un8Mqw+7T/lLi9Xq478Z/4ZaPiZ7DlkB8we35hNZsfidr4/tK1Z1daKGtZM3Mw+8LoxZYv+vw9jFmrljdWytGogyMksrxdaLaZ2uutYnbV9UggICAgICAgICAgICAgICD4UHKOPOBsRqqpz6ecup5SCGOlc1sJI6hk2Ivc/Gy6cWatK947uXLW+/phVP9kmI2ccsVwdBn9rzBtp8Vr97r8MuOT/F7xT0fV2FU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",
          }} />
      </View>
      <KeyboardAvoidingView>

        <View>
          <Text style={{ fontSize: 17, fontWeight: "bold", marginTop: 8, color: "#041E42" }}>Register to your Account</Text>
        </View>
      </KeyboardAvoidingView>
      <View>
        <View style={{ marginTop: 20 }}>
        <View style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
          backgroundColor: "#D0D0D0",
          paddingVertical: 5,
          borderRadius: 5,
          marginTop: 20
        }}>
         <Octicons style={{ marginLeft: 15 }} name="feed-person" size={24} color="black" />
          <TextInput
            value={name}
            onChangeText={(text) => setName(text)}
            style={{ color: "gray", marginVertical: 10, width: 300, fontSize: name ? 16 : 16 }}
            placeholder='Enter your Name' />
        </View>
        </View>
      </View>
      <View style={{ marginTop: 1 }}>
        <View style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
          backgroundColor: "#D0D0D0",
          paddingVertical: 5,
          borderRadius: 5,
          marginTop: 30
        }}>
          <Zocial style={{ marginLeft: 15 }} name="email" size={24} color="black" />
          <TextInput
            value={email}
            onChangeText={(text) => setEmail(text)}
            style={{ color: "gray", marginVertical: 10, width: 300, fontSize: email ? 16 : 16 }}
            placeholder='Enter your Email  ' />
        </View>

      </View>
      <View style={{ marginTop: 5}}>
        <View style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
          backgroundColor: "#D0D0D0",
          paddingVertical: 5,
          borderRadius: 5,
          marginTop: 20
        }}>
          <FontAwesome6 style={{ marginLeft: 15 }} name="user-lock" size={24} color="black" />
          <TextInput
            value={password}
            onChangeText={(text) => setPassword(text)}
            secureTextEntry={true}
            style={{ color: "gray", marginVertical: 10, width: 300, fontSize: password ? 16 : 16 }}
            placeholder='Enter your Password' />
        </View>
<View></View>
      </View>
      <View style={{ marginTop: 12, flexDirection: "row", justifyContent: "space-between", gap: 80 }}>
        <Text>Keep me logged in</Text>
        <Text style={{ color: "#007FFF", fontWeight: "500" }}>Forgot Password</Text>

      </View>

      <View style={{ marginTop: 40, }}>
        <Pressable
        onPress={handleRegister}
          style={{
            width: 200,
            backgroundColor: "#FEBE10",
            borderRadius: 6,
            marginLeft: "auto",
            marginRight: "auto",
            padding: 15,
          }}>
          <Text style={{ textAlign: 'center', color: "white", fontSize: 16, fontWeight: "bold" }}>Register </Text>
        </Pressable>
        <Pressable onPress={() => navigation.goBack()}
        
         style={{ marginTop: 15 }}>
          <Text style={{ textAlign: 'center', color: "gray", fontSize: 16 }}>Already have an account ? Sign In</Text>
        </Pressable>

      </View>
    </SafeAreaView>

  );
};

export default RegisterScreen;

const styles = StyleSheet.create({});