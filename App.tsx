import { Button, Host } from '@expo/ui/swift-ui'
import { buttonStyle } from '@expo/ui/swift-ui/modifiers'
import { useState } from 'react'
import { Modal, Pressable, ScrollView, Text, View } from 'react-native'

export default function App() {
  const [sheet, setSheet] = useState(false)
  return (
    <View style={{ flex: 1, paddingTop: 60 }}>
      <Pressable onPress={() => setSheet(true)} style={{ padding: 16, backgroundColor: '#cde' }}>
        <Text>Open the same list in a page sheet</Text>
      </Pressable>
      <Presses />
      <Modal visible={sheet} presentationStyle="pageSheet" animationType="slide" onRequestClose={() => setSheet(false)}>
        <View style={{ flex: 1, paddingTop: 16 }}>
          <Pressable onPress={() => setSheet(false)} style={{ padding: 16, backgroundColor: '#cde' }}>
            <Text>Close</Text>
          </Pressable>
          <Presses />
        </View>
      </Modal>
    </View>
  )
}

function Presses() {
  const [presses, setPresses] = useState(0)
  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 28 }}>Presses: {presses}</Text>
      <Host matchContents>
        <Button label="Default button" onPress={() => setPresses((n) => n + 1)} />
      </Host>
      <Host matchContents>
        <Button label="Plain button" modifiers={[buttonStyle('plain')]} onPress={() => setPresses((n) => n + 1)} />
      </Host>
      {Array.from({ length: 40 }, (_, i) => (
        <View key={i} style={{ height: 60, backgroundColor: i % 2 ? '#eee' : '#ddd' }} />
      ))}
    </ScrollView>
  )
}
