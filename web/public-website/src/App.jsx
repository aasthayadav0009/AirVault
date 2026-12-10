
import { useState } from 'react'
import { Header, Footer, Button, Input, Modal } from '../../shared-ui/src';//yha par import kara shared-ui main se compontent import kar rhe hain.

function App() {
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState('')

  const links = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-page">
      <Header logo="AirVault" links={links} phone="+911234567890" />

      <main className="flex-1 w-full max-w-md mx-auto p-4 space-y-4">
        <Input
          label="Name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <Button label="Open Modal" onClick={() => setShowModal(true)} />
      </main>

      <Modal isOpen={showModal} title="Hello" onClose={() => setShowModal(false)}>
        <p className="text-muted mb-4">This is a modal.</p>
        <Button label="Close" onClick={() => setShowModal(false)} />
      </Modal>

      <Footer brand="AirVault" tagline="Your trusted partner" />
    </div>
  )
}

export default App