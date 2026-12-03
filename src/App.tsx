import ProfileHeader from './components/ProfileHeader'
import { profile } from './data/profile'

// App is the root component: everything on the page lives inside it.
// It hands the profile data to ProfileHeader as a prop.
function App() {
  return (
    <main>
      <ProfileHeader profile={profile} />
    </main>
  )
}

export default App
