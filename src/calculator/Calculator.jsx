import { StyleSheet, Text, View, TextInput, Button } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react'

import { useState } from 'react'

const Calculator = () => {
  
  const [sayi1, setsayi1] = useState('')
  const [sayi2, setsayi2] = useState('')
  const [sonuc, setsonuc] = useState('')


const topla = () => {
  const toplam = Number(sayi1) + Number(sayi2)
  setsonuc(toplam)
}

const cikar = () => {
  const fark = Number(sayi1) - Number(sayi2)
  setsonuc(fark)
}

const carp = () => {
  const carpim = Number(sayi1) * Number(sayi2)
  setsonuc(carpim)
}

const bol = () => {
  const bolum = Number(sayi1) / Number(sayi2)
  setsonuc(bolum)
}

  return (
   <SafeAreaView style={{ flex: 1 }}>  
    <View style={styles.container}>
        <Text style={styles.title}>Hesap Makinesi</Text>
        <TextInput
          style={styles.input}
          placeholder="Sayı 1"
          value={sayi1}
          onChangeText={setsayi1}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Sayı 2"
          value={sayi2}
          onChangeText={setsayi2}
          keyboardType="numeric"
        />
        <View style={styles.buttonContainer}>
          <Button title="Topla" onPress={topla} />
          <Button title="Çıkar" onPress={cikar} />
          <Button title="Çarp" onPress={carp} />
          <Button title="Bölme" onPress={bol} />
        </View>
        <Text style={styles.result}>Sonuç: {sonuc}</Text>
    </View>
  </SafeAreaView>
  )
}

export default Calculator

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    padding: 15,
  },
  buttonContainer: {
    gap: 10,
    marginBottom: 20,
  },
  result: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  }, 
})