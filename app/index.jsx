import { Link, useRouter } from 'expo-router'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'

export default function App() {
  const router = useRouter();

  function irExplorer() {
    router.push("/explorer")
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.subtitle}> Voce está acessando a rota home</Text>

      <Link href={"/explorer"}>
        <Text style={styles.Link}> Ir para Explorer </Text>
      </Link>

      <TouchableOpacity onPress={irExplorer}>
        <Text style={styles.Link} >Ir para Explorer</Text>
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
    color: "#2600fa",
    fontWeight: "500"
  }

})
