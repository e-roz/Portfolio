import type { Profile } from '../data/profile'
import '../styles/ProfileHeader.css'

// Props = the inputs a component receives from its parent.
type ProfileHeaderProps = {
  profile: Profile
}

// "Jean Zyril Reyes" -> "JR" (first letter of the first and last word).
function getInitials(name: string): string {
  const words = name.trim().split(/\s+/)
  const first = words[0]?.[0] ?? ''
  const last = words.length > 1 ? words[words.length - 1][0] : ''
  return (first + last).toUpperCase()
}

function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="profile-header">
      <div className="profile-header__photo">
        {profile.photoUrl ? (
          <img src={profile.photoUrl} alt={`Photo of ${profile.name}`} />
        ) : (
          // aria-hidden: screen readers skip the initials, the name is read from the <h1>.
          <span aria-hidden="true">{getInitials(profile.name)}</span>
        )}
      </div>

      <div className="profile-header__info">
        <h1 className="profile-header__name">{profile.name}</h1>

        <ul className="profile-header__stats">
          {profile.stats.map((stat) => (
            // key helps React track each item in a list between renders.
            <li key={stat.label}>
              <strong>{stat.value}</strong> {stat.label}
            </li>
          ))}
        </ul>

        <p className="profile-header__headline">{profile.headline}</p>
        <p className="profile-header__bio">{profile.bio}</p>
      </div>
    </header>
  )
}

export default ProfileHeader
