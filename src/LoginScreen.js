import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function LoginScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Welcome Back 👋</Text>
                <Text style={styles.subtitle}>Login to continue</Text>


                <TextInput
                    placeholder="Email"
                    style={styles.input}
                    placeholderTextColor="#999"
                />
                <TextInput
                    placeholder="Password"
                    secureTextEntry
                    style={styles.input}
                    placeholderTextColor="#999"
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.replace("Home")} 
                >
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
                    <Text style={styles.link}>Don't have an account? Signup</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#eaf4ff",
        padding: 20,
    },
    card: {
        width: "100%",
        backgroundColor: "#fff",
        padding: 25,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 6,
    },
    title: {
        fontSize: 26,
        fontWeight: "700",
        marginBottom: 5,
        textAlign: "center",
        color: "#222",
    },
    subtitle: {
        fontSize: 14,
        color: "#666",
        marginBottom: 20,
        textAlign: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 12,
        padding: 14,
        marginBottom: 15,
        backgroundColor: "#fafafa",
        fontSize: 16,
        color: "#000", // 👈 Fix: makes typed text visible
    },
    button: {
        backgroundColor: "#0066cc",
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 15,
        shadowColor: "#0066cc",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
    link: {
        color: "#0066cc",
        fontSize: 14,
        textAlign: "center",
        marginTop: 5,
    },
});
