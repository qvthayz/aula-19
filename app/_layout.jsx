import { Stack } from 'expo-router'

export default function Layout() {
    return (
        <Stack>
            <Stack.Screen name='index' options={{
                title: "Home",
                headerTintColor:"#8099e0",
                animation: "slide_from_right" 
            }} 
            />
            <Stack.Screen name='explorer'
             options={{
                title: "Explore",
                headerTintColor:"#8099e0",
                animation: "slide_from_right"
            }}  />
        </Stack>
    )
}