import { useState } from 'react'
import { api } from '../../lib/api'

export default function NewsletterForm({ inputStyle = {} }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null) // 'success' | 'error'
  const [msg, setMsg] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const data = await api.subscribe(email)
      setStatus('success')
      setMsg(data.message)
      setEmail('')
    } catch (err) {
      setStatus('error')
      setMsg(err.message || 'Bir hata oluştu')
    }
  }

  return (
    <form className="flex gap-2" style={inputStyle} onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="E-posta adresiniz"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        className="flex-1 min-w-0 px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400 transition-colors"
      />
      <button
        type="submit"
        className="px-5 h-10 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap cursor-pointer"
      >
        Abone Ol
      </button>
      {status && <p className={`text-xs mt-1 ${status === 'success' ? 'text-emerald-600' : 'text-red-500'}`}>{msg}</p>}
    </form>
  )
}
