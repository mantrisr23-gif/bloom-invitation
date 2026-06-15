import Cover from './components/Cover'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import OurStory from './components/OurStory'
import EventDetails from './components/EventDetails'
import Gallery from './components/Gallery'
import RSVP from './components/RSVP'
import PetalDrift from './components/PetalDrift'
import Closing from './components/Closing'
// ...
function App() {
  return (
    <main style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
      {/* The new Cover element */}
      <Cover />
      
      <PetalDrift />
      
      {/* Content Stack */}
      <Hero />
      <Countdown />
      <OurStory />
      <EventDetails />
      <Gallery />
      <RSVP />
   {/* The magical finale */}
      <Closing />
    </main>
  )
}

export default App