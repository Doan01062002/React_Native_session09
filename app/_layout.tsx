import React from 'react'
import { StyleSheet, View } from 'react-native'
import ContactManager from './contact_manager'

export default function _layout() {
  return (
    <View style={styles.container}>
        <ContactManager></ContactManager>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
})
