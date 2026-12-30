import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { BoltIcon, SearchIcon } from '../ui/icons'
import type { UserProfile } from '../../types/auth'
import styles from './AdminTopBar.module.css'

type AdminTopBarProps = {
  perfil: UserProfile | null
}

function getInitials(nome: string) {
  const parts = nome.trim().split(/\s+/)
  const initials = parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : parts[0]?.slice(0, 2)
  return (initials ?? 'U').toUpperCase()
}

export function AdminTopBar({ perfil }: AdminTopBarProps) {
  const navigate = useNavigate()
  const [busca, setBusca] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!busca.trim()) return
    navigate('/admin/usuarios', { state: { busca: busca.trim() } })
  }

  return (
    <div className={styles.bar}>
      <form className={styles.search} onSubmit={handleSubmit} role="search">
        <SearchIcon className={styles.searchIcon} />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Buscar usuários..."
          aria-label="Buscar usuários"
          value={busca}
          onChange={(event) => setBusca(event.target.value)}
        />
      </form>

      <div className={styles.actions}>
        {perfil?.xp !== undefined && (
          <span className={`${styles.pill} ${styles['pill--purple']}`}>
            <BoltIcon className={styles.pillIcon} />
            {perfil.xp.toLocaleString('pt-BR')}
          </span>
        )}

        <span className={styles.avatar}>{getInitials(perfil?.nome ?? 'Usuário')}</span>
      </div>
    </div>
  )
}
