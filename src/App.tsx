import Highlights from './components/Highlights'
import PostGrid from './components/PostGrid'
import ProfileHeader from './components/ProfileHeader'
import { highlights } from './data/highlights'
import { profile } from './data/profile'
import { projects } from './data/projects'

// App is the root component: everything on the page lives inside it.
// It hands the profile data to ProfileHeader as a prop.
function App() {
  return (
    <main>
      <ProfileHeader profile={profile} />
      <Highlights highlights={highlights} />
      <PostGrid projects={projects} />
    </main>
  )
}

export default App
