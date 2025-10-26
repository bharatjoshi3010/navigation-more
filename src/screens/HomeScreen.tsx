import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

//navigational imports
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>

export default function HomeScreen({navigation}: HomeProps) {
  return (
    <SafeAreaView style={{flex:1, backgroundColor:'red', alignItems: 'center', justifyContent:'center'}}>
    <View>
      <Text style={{fontWeight: 'bold', fontSize: 24}}>HomeScreen</Text>
    </View>
    <Pressable
    onPress={() => navigation.push('Inbox', {numberOfUnreadMsg: 50})}
    >
        <Text> Lets open inbox</Text>
    </Pressable>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})