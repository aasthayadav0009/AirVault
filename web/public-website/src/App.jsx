import { useState } from 'react'
import { Header, Footer, Button, Input, Modal, CallButton } from '../../shared-ui/src'

function App() {
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState('')

  const links = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-page">
      <Header logo="AirVault" links={links} />

      <main className="flex-1 w-full max-w-md mx-auto p-4 space-y-4">
        <Input
          label="Name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <Button label="Open Modal" onClick={() => setShowModal(true)} />

        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-40 bg-card rounded-lg p-4 text-muted">
            Sample section {n}
          </div>
        ))}
      </main>

      <Modal isOpen={showModal} title="Hello" onClose={() => setShowModal(false)}>
        <p className="text-muted mb-4">This is a modal.</p>
        <Button label="Close" onClick={() => setShowModal(false)} />
      </Modal>

      <CallButton phone="+610000000000" />

      <Footer
        brand="AirVault"
        tagline="Your trusted partner"
        businessName="AirVault Pty Ltd"
        abn="00 000 000 000"
        address="Guildford, Australia"
      />
    </div>
  )
}

export default App