import React, { useState } from 'react';
import { 
  Button, 
  Input, 
  Modal, 
  Card, 
  CardHeader, 
  CardBody, 
  CardFooter 
} from './components';
import { Search, Download, Heart, Share2 } from 'lucide-react';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Component Library Showcase
          </h1>
          <p className="text-xl text-gray-600">
            A beautiful collection of reusable React components
          </p>
        </div>

        <div className="space-y-12">
          {/* Button Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-6">Buttons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">Button Variants</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-3">
                    <Button variant="primary" fullWidth>Primary</Button>
                    <Button variant="secondary" fullWidth>Secondary</Button>
                    <Button variant="outline" fullWidth>Outline</Button>
                    <Button variant="ghost" fullWidth>Ghost</Button>
                    <Button variant="danger" fullWidth>Danger</Button>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">Button Sizes</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-3">
                    <Button size="sm" fullWidth>Small</Button>
                    <Button size="md" fullWidth>Medium</Button>
                    <Button size="lg" fullWidth>Large</Button>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">Button States</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-3">
                    <Button leftIcon={<Download size={16} />} fullWidth>
                      With Icon
                    </Button>
                    <Button loading fullWidth>
                      Loading
                    </Button>
                    <Button disabled fullWidth>
                      Disabled
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          </section>

          {/* Input Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-6">Inputs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">Input Examples</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <Input
                      label="Name"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="john@example.com"
                      leftIcon={<Search size={16} />}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      success={email.includes('@') && email.includes('.') ? 'Valid email!' : undefined}
                      error={email && (!email.includes('@') || !email.includes('.')) ? 'Please enter a valid email' : undefined}
                    />
                    <Input
                      label="Password"
                      type="password"
                      placeholder="Enter password"
                      helperText="Must be at least 8 characters"
                    />
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">Input Sizes</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <Input size="sm" label="Small" placeholder="Small input" />
                    <Input size="md" label="Medium" placeholder="Medium input" />
                    <Input size="lg" label="Large" placeholder="Large input" />
                  </div>
                </CardBody>
              </Card>
            </div>
          </section>

          {/* Modal Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-6">Modals</h2>
            <Card>
              <CardHeader>
                <h3 className="text-lg font-medium">Modal Examples</h3>
              </CardHeader>
              <CardBody>
                <div className="flex flex-wrap gap-4">
                  <Button onClick={() => setIsModalOpen(true)}>
                    Open Modal
                  </Button>
                </div>
              </CardBody>
            </Card>
          </section>

          {/* Card Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-6">Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card variant="default">
                <CardHeader>
                  <h3 className="text-lg font-medium">Default Card</h3>
                </CardHeader>
                <CardBody>
                  <p className="text-gray-600">
                    This is a default card with standard styling and shadow.
                  </p>
                </CardBody>
              </Card>

              <Card variant="outlined">
                <CardHeader>
                  <h3 className="text-lg font-medium">Outlined Card</h3>
                </CardHeader>
                <CardBody>
                  <p className="text-gray-600">
                    This card has a border but no shadow for a cleaner look.
                  </p>
                </CardBody>
              </Card>

              <Card variant="elevated" hoverable>
                <CardHeader>
                  <h3 className="text-lg font-medium">Elevated Hoverable</h3>
                </CardHeader>
                <CardBody>
                  <p className="text-gray-600">
                    This card has elevated shadow and hover effects.
                  </p>
                </CardBody>
              </Card>

              <Card hoverable padding="none" variant="outlined" className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop"
                  alt="Card image"
                  className="w-full h-48 object-cover"
                />
                <CardBody>
                  <h4 className="font-medium mb-2">Blog Post Card</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    A beautiful card design perfect for blog posts and articles.
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                        <Heart size={14} />
                        <span>24</span>
                      </button>
                      <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                        <Share2 size={14} />
                      </button>
                    </div>
                    <span>Mar 15</span>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">Pricing Card</h3>
                </CardHeader>
                <CardBody>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      $29<span className="text-lg text-gray-500 font-normal">/mo</span>
                    </div>
                    <p className="text-gray-600 mb-4">Perfect for small teams</p>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>✓ Up to 10 users</li>
                      <li>✓ 100GB storage</li>
                      <li>✓ Priority support</li>
                    </ul>
                  </div>
                </CardBody>
                <CardFooter>
                  <Button variant="primary" fullWidth>
                    Get Started
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">Contact Form</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <Input label="Name" placeholder="Your name" size="sm" />
                    <Input label="Email" type="email" placeholder="your@email.com" size="sm" />
                  </div>
                </CardBody>
                <CardFooter>
                  <div className="flex gap-2">
                    <Button variant="primary" size="sm">Send</Button>
                    <Button variant="outline" size="sm">Cancel</Button>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </section>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Example Modal"
        size="md"
      >
        <div className="space-y-4">
          <p>
            This is an example modal with proper focus management, keyboard navigation,
            and accessibility features.
          </p>
          <div className="space-y-3">
            <Input label="Modal Input" placeholder="Type something..." />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                Save
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default App;