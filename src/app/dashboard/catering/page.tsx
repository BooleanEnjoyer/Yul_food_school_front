'use client'

export default function Home() {
  if (typeof window !== 'undefined') {
    const role = localStorage.getItem('role')
    if (role == 'admin') {
      return <p>You are an admin, welcome!</p>
    }
    return <div>catering page</div>
  }
}
