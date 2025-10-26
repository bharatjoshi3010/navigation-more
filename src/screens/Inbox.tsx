import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

//navigational imports
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'
import { useNavigation } from '@react-navigation/native'

type InboxProps = NativeStackScreenProps<RootStackParamList, 'Inbox'>

export default function Inbox({route}: InboxProps) {
    const {numberOfUnreadMsg} = route.params
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <SafeAreaView style={{flex:1, backgroundColor:'red', alignItems: 'center', justifyContent:'center'}}>
    <View>
      <Text style={{fontWeight: 'bold', fontSize: 24}}>I am inbox </Text>
      <Text>there are {numberOfUnreadMsg} pending</Text>
    </View>
    <Pressable
    onPress={() => navigation.push('SearchPages', {searchName: 'Bharat'})}
    >
        <Text>Click me to open the search box</Text>
    </Pressable>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})