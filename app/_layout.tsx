import { Tabs } from "expo-router";
import './globals.css';

export default function RootLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
            headerShown: false,
          }}
      >
        <Tabs.Screen 
          name="index" 
          options={{ title: 'Home' }}
        />
        <Tabs.Screen 
          name="settings" 
          options= {{ title: 'Settings' }} 
        />
      </Tabs>
    </>
  )
}
