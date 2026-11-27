import { useLocalStorage } from '@/hooks/useLocalStorage'

interface Profile {
  name: string
  email: string
  language: string
}

export default function UserProfile() {
  const [profile, setProfile] = useLocalStorage<Profile>('profile', { name: '', email: '', language: 'en' })
  const set = (patch: Partial<Profile>) => setProfile((current) => ({ ...current, ...patch }))
  const input = 'border rounded p-2 w-full dark:bg-gray-800'

  return (
    <div className="max-w-sm space-y-3">
      <input value={profile.name} onChange={(event) => set({ name: event.target.value })} placeholder="Name" className={input} />
      <input value={profile.email} onChange={(event) => set({ email: event.target.value })} placeholder="Email" type="email" className={input} />
      <select value={profile.language} onChange={(event) => set({ language: event.target.value })} className={input}>
        <option value="en">English</option>
        <option value="az">Azərbaycan</option>
        <option value="ru">Русский</option>
      </select>
      <p className="text-sm text-gray-500">Saved automatically</p>
    </div>
  )
}