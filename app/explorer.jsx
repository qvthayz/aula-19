import { Link, useRouter } from 'expo-router'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'

export default function Explorer() {
    const router = useRouter();

    function irHome() {
        router.push("/")
  }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Explorer</Text>
            <Text style={styles.subtitle}> Voce está acessando a rota Explorer</Text>

            <Link href={"/"}>
                <Text style={styles.Link}> Ir para Home </Text>
            </Link>

            <TouchableOpacity onPress={irHome}>
                <Text style={styles.Link} >Ir para HOME</Text>
            </TouchableOpacity>
        </View>

    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 32
    },
    title: {
        fontSize: 12,
        color: "#0f0f0f"
    },
    subtitle: {
        fontSize: 12,
        color: "#0f0f0f"
    },
    Link: {
        color: "#7660f3",
        fontWeight: "500"
    }

})
