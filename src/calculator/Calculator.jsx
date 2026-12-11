import { StyleSheet, Text, View, TextInput, Button } from 'react-native'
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
    <View style={styles.container}>
        <text style={styles.title}>Hesap Makinesi</text>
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
  )
}

export default Calculator

const styles = StyleSheet.create({})