import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

//navigational imports
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

//importing screens
import HomeScreen from './screens/HomeScreen'
import Inbox from './screens/Inbox'
import SearchPages from './screens/SearchPage'

export type RootStackParamList = {
  Home : undefined;
  Inbox : {numberOfUnreadMsg : number}
  SearchPages : {searchName : string}
};

const Stack = createNativeStackNavigator<RootStackParamList>()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen
        name='Home'
        component={HomeScreen}
        options={
          {title: 'Main Screen'}
        }
        />
        <Stack.Screen
        name='Inbox'
        component={Inbox}
        options={
          {title: 'Inbox'}
        }
        />
        <Stack.Screen
        name='SearchPages'
        component={SearchPages}
        options={
          {title: 'Search'}
        }
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

const styles = StyleSheet.create({})