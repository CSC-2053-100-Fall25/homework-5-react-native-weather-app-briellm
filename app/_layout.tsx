import { Stack } from "expo-router";
 
export default function RootLayout() { 
  return ( 
    <Stack> 
      {/* Main Screen */} 
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Briell's Weather App", 
          headerStyle: { 
            backgroundColor: '#ffb6c1', 
          }, 
          headerTintColor: '#FFFFFF', 
          headerTitleStyle: { 
            fontWeight: 'bold', 
            fontSize: 24, 
          }, 
        }} 
      /> 
       
      {/* Detail Screen */} 
      <Stack.Screen 
        name="CityDetail" 
        options={{ 
          title: "City Details", 
          headerStyle: { 
            backgroundColor: '#FFFFFF', 
          }, 
          headerTintColor: '#ffb6c1', 
          headerTitleStyle: { 
            fontWeight: 'bold', 
            fontSize: 24, 
          }, 
        }} 
      /> 
    </Stack> 
  ); 
} 