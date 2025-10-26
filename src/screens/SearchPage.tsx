import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

//navigation Props
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'
import { useNavigation } from '@react-navigation/native'

type searchProps = NativeStackScreenProps<RootStackParamList, 'SearchPages'>


export default function SearchPages({route}: searchProps) {
    const {searchName} = route.params
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <SafeAreaView style={{flex:1, backgroundColor:'red', alignItems: 'center', justifyContent:'center'}}>
    <View>
      <Text style={{fontWeight: 'bold', fontSize: 24}}>What you want to search about {searchName}</Text>
    </View>
    <Pressable
    onPress={() => navigation.popToTop()}
    >
        <Text>Press me to go one step back.
        </Text>
    </Pressable>
    <Text>My back button you will go to home screen</Text>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})