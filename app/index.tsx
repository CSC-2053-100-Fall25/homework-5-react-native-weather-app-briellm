import React, { useState, useEffect } from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';
import { Image } from 'react-native';
import * as Location from 'expo-location';
import { router, useRouter } from 'expo-router';
import { TouchableOpacity, Button } from 'react-native';
import * as Speech from 'expo-speech'; 

export default function Index() {
// Set weather type as any to avoid strict type checking
const [weather, setWeather] = useState<any>(null);
const [location, setLocation] = useState<any>(null); 
const [errorMsg, setErrorMsg] = useState<string | null>(null); 
const [cityWeatherList, setCityWeatherList] = useState<any[]>([]); 

// List of additional cities with their coordinates 
const additionalCities = [ 
{ name: "New York", latitude: 40.7128, longitude: -74.0060 }, 
{ name: "Los Angeles", latitude: 34.0522, longitude: -118.2437 }, 
{ name: "Chicago", latitude: 41.8781, longitude: -87.6298 }, 
{ name: "Philadelphia", latitude: 39.9526, longitude: -75.1652},
{ name: "Miami", latitude: 25.7752, longitude: -80.2086},
{ name: "Dallas", latitude: 32.7933, longitude: -96.7665},
{ name: "New Orleans", latitude: 29.95265, longitude: -90.07507},
{ name: "Seattle", latitude: 47.608013, longitude: -122.335167},
{ name: "Phoenix", latitude: 33.448376, longitude: -112.074036},
{ name: "Honolulu", latitude: 21.315603, longitude: -157.858093}
];




const speakWeather = (cityWeather: any) => { 
    const message = `The weather in ${cityWeather.name} is 
${cityWeather.description},  
                     with a temperature of ${cityWeather.temp}`; 
    Speech.speak(message, { 
      rate: 0.9,    // Speed of speech (0.5 = slow, 2.0 = fast) 
      pitch: 1.0,   // Pitch of voice 
    }); 
  }; 

  const stopSpeaking = () => { 
Speech.stop(); 
}; 
useEffect(() => {
  const getLocationAndFetchWeather = async () => { 
  let { status } = await 
  Location.requestForegroundPermissionsAsync(); 
  if (status !== 'granted') { 
    setErrorMsg('Permission to access location was denied'); 
    return; 
  } 
  // Retrieve the current location 
  const currentLocation = await 
  Location.getCurrentPositionAsync({}); 
  const { latitude, longitude } = currentLocation.coords; 
  // Save location to state 
  setLocation({ latitude, longitude }); 
  // Fetch weather data for the current location 
  fetchWeather(latitude, longitude, "Your Location"); 
};

  const fetchWeather = async (latitude: number, longitude: number, cityName: string) => {
    const apiKey = '0f0d8c324a10cd61c76390d9d818cb09'; 
    const url =
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=imperial`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.cod === 200) {
        const cityWeather = { 
        name: cityName, 
        temp: `${data.main.temp}°F`, 
        description: data.weather[0].description, 
        icon: data.weather[0].icon, 
        humidity: `${data.main.humidity}%`, 
        windSpeed: `${data.wind.speed}MPH`, 
        }; 
        setCityWeatherList(prevList => [cityWeather, 
        ...prevList]); // Adds to the list
      } else {
      alert('Failed to fetch weather data.');
      }
    } catch (error) {
      alert('Error fetching weather data.');
    }
  };

 
 getLocationAndFetchWeather();
additionalCities.forEach(city => { 
fetchWeather(city.latitude, city.longitude, city.name); 
});




}

, []);
return (
 <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' 
  }}> 
          <Text>Weather in Your Location and Other Cities:</Text> 
          {errorMsg ? ( 
              <Text>{errorMsg}</Text> 
          ) : ( 
              <FlatList 
                data={cityWeatherList} 
                keyExtractor={(item) => item.name} 
                renderItem={({ item }) => ( 
                  <TouchableOpacity 
                    onPress={() => 
                    router.push({ 
                      pathname: '/CityDetail', 
                      params: { cityData: JSON.stringify(item) }, 
                      //Serialize cityData as a JSON string 
                    }) 
                    } 
                    > 
                    <View style={styles.cityItem}> 
                      <Text style = {styles.cityName}>{item.name}</Text> 
                      <Text>Temperature: {item.temp}</Text> 
                      <Text>Conditions: {item.description}</Text> 
                      <Image 
                              style={{ width: 50, height: 50 }} 
                              source={{ uri: `https://openweathermap.org/img/wn/${item.icon}.png` }} />
                    <Button title='Speak Weather' onPress={() => speakWeather(item)}></Button>
                    <Button title="🔇 Stop" onPress={stopSpeaking} />
                      
                    
                    </View> 
                  </TouchableOpacity> 
                )} 
/> 
          )} 
      </View>
  );
}

const styles = StyleSheet.create({
  cityName: {
      fontSize: 20,
      fontWeight: 'bold',
      padding: 5
  },
  cityItem: {
    backgroundColor: '#ffb6c1',
    borderColor:'#ffb6c1',
    borderWidth: 2,
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    margin: 15,
    tintColor: '#545677'
  },
  button:{
    backgroundColor: '#545677'
  }
  
})