import { StyleSheet, View } from 'react-native'
import React from 'react'
import Calculator from './src/calculator/Calculator'

const App = () => {
  return (
    <View style={styles.container}>
      <Calculator />
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})