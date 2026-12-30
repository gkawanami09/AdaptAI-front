import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AdminPageLayout } from '../../components/layout/AdminPageLayout'
import { Breadcrumb } from '../../components/ui/Breadcrumb'
import { TitlePage } from '../../components/ui/TitlePage'
import { UnderlineTabs } from '../../components/ui/UnderlineTabs'
import { TextField } from '../../components/ui/TextField'
import { SelectField } from '../../components/ui/SelectField'
import { FilterChip } from '../../components/ui/FilterChip'
import { Pagination } from '../../components/ui/Pagination'
import { Button } from '../../components/ui/Button'
import { CardDiv } from '../../components/cards/CardDiv'
import { SettingsSection } from '../../components/cards/SettingsSection'
import { PermissionTable } from '../../components/cards/PermissionTable'
import { SaveBar } from '../../components/layout/SaveBar'
import { Toast } from '../../components/ui/Toast'
import type { ToastType } from '../../components/ui/Toast'
import {
  BoltIcon,
  SearchIcon,
} from '../../components/ui/icons'
import styles from './AdminConfiguracoes.module.css'

import {
  enviarLogo,
  getConfiguracoesGerais,
  patchConfiguracoesGerais,
} from '../../services/configuracoes'
import { getUsuarios, patchUsuario } from '../../services/usuarios'
import { CARGO_LABEL, CARGOS } from '../../constants/usuarios'
import type { ConfiguracoesGerais } from '../../types/configuracoes'
import type { PatchUsuarioParams, UsuarioCargo, UsuarioResumo, UsuarioStatus } from '../../types/usuarios'

const ITENS_POR_PAGINA = 8

const TABS = [
  { value: 'geral', label: 'Geral' },
  { value: 'usuarios', label: 'Usuários' },
  { value: 'permissoes', label: 'Permissões' },
]

const CARGO_FILTERS: { value: UsuarioCargo | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  ...CARGOS.map((value) => ({ value, label: CARGO_LABEL[value] })),
]

const STATUS_FILTERS: { value: UsuarioStatus | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'ativo', label: 'Ativos' },
  { value: 'suspenso', label: 'Suspensos' },
]

export function AdminConfiguracoes() {
  const [tab, setTab] = useState('geral')

  return (
    <AdminPageLayout>
      <div className={styles.page}>
        <Breadcrumb items={[{ label: 'Configurações' }]} />

        <div className={styles.header}>
          <TitlePage title="Configurações" subtitle="Gerencie as configurações da plataforma." />
        </div>

        <div className={styles.tabsRow}>
          <UnderlineTabs options={TABS} value={tab} onChange={setTab} />
        </div>

        {tab === 'geral' && <TabGeral />}
        {tab === 'usuarios' && <TabUsuariosLink />}
        {tab === 'permissoes' && <TabPermissoes />}
      </div>
    </AdminPageLayout>
  )
}

function TabUsuariosLink() {
  const navigate = useNavigate()

  return (
    <div className={styles.tabContent}>
      <SettingsSection
        title="Usuários da plataforma"
        description="A administração completa de usuários (cargos, status, suspensão, ofensiva, histórico) já existe na tela de Usuários."
      >
        <Button fullWidth={false} onClick={() => navigate('/admin/usuarios')}>
          Ir para Usuários
        </Button>
      </SettingsSection>
    </div>
  )
}

function TabGeral() {
  const [config, setConfig] = useState<ConfiguracoesGerais | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState(false)
  const [enviandoLogo, setEnviandoLogo] = useState(false)
  const [erroLogo, setErroLogo] = useState<string | null>(null)
  const logoInputRef = useRef<HTMLInputElement>(null)

  async function carregar() {
    setCarregando(true)
    setErro(false)
    try {
      const resposta = await getConfiguracoesGerais()
      setConfig(resposta.configuracoes)
    } catch (err) {
      console.error(err)
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  async function handleSalvar() {
    if (!config) return
    setSalvando(true)
    try {
      const resposta = await patchConfiguracoesGerais(config)
      setConfig(resposta.configuracoes)
    } catch (err) {
      console.error(err)
    } finally {
      setSalvando(false)
    }
  }

  async function handleAlterarLogo(event: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = event.target.files?.[0]
    event.target.value = ''
    if (!arquivo || !config) return

    setEnviandoLogo(true)
    setErroLogo(null)
    try {
      const resposta = await enviarLogo(arquivo, 'logo')
      setConfig(resposta.configuracoes)
    } catch (err) {
      console.error(err)
      setErroLogo(err instanceof Error ? err.message : 'Não foi possível enviar a logo.')
    } finally {
      setEnviandoLogo(false)
    }
  }

  if (carregando) {
    return (
      <CardDiv>
        <p className={styles.emptyState}>Carregando configurações...</p>
      </CardDiv>
    )
  }

  if (erro || !config) {
    return (
      <CardDiv>
        <p className={styles.emptyState}>Não foi possível carregar as configurações.</p>
        <div className={styles.retryRow}>
          <Button fullWidth={false} onClick={carregar}>
            Tentar novamente
          </Button>
        </div>
      </CardDiv>
    )
  }

  return (
    <div className={styles.tabContent}>
      <div className={styles.sectionsRow}>
        <SettingsSection title="Informações da Plataforma" description="Dados básicos da plataforma exibidos para os usuários.">
          <TextField
            id="nome-plataforma"
            label="Nome da Plataforma"
            value={config.nome_plataforma}
            onChange={(event) => setConfig({ ...config, nome_plataforma: event.target.value })}
          />
          <TextField
            id="slogan"
            label="Slogan"
            value={config.slogan}
            onChange={(event) => setConfig({ ...config, slogan: event.target.value })}
          />
          <label className={styles.textareaField}>
            <span>Descrição</span>
            <textarea
              rows={3}
              value={config.descricao}
              onChange={(event) => setConfig({ ...config, descricao: event.target.value })}
            />
          </label>
        </SettingsSection>

        <SettingsSection title="Aparência e Branding" description="Personalize a identidade visual da plataforma.">
          <div className={styles.fieldGroup}>
            <span>Logo da Plataforma</span>
            <div className={styles.logoRow}>
              <span className={styles.logoPreview}>
                {config.logo_url ? <img src={config.logo_url} alt="Logo da plataforma" /> : <BoltIcon />}
              </span>
              <div className={styles.logoActions}>
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleAlterarLogo}
                />
                <Button
                  type="button"
                  variant="outline"
                  fullWidth={false}
                  size="sm"
                  disabled={enviandoLogo}
                  onClick={() => logoInputRef.current?.click()}
                >
                  {enviandoLogo ? 'Enviando...' : 'Alterar Logo'}
                </Button>
              </div>
            </div>
            {erroLogo && <p className={styles.validationMessage}>{erroLogo}</p>}
          </div>

          <SelectField
            id="tema"
            label="Modo Padrão"
            value={config.tema}
            onChange={(event) => setConfig({ ...config, tema: event.target.value as ConfiguracoesGerais['tema'] })}
          >
            <option value="claro">Claro</option>
            <option value="escuro">Escuro</option>
            <option value="sistema">Sistema</option>
          </SelectField>
        </SettingsSection>

        <SettingsSection title="Configurações de Data e Hora" description="Defina o fuso horário e formato de exibição.">
          <SelectField
            id="timezone"
            label="Fuso Horário"
            value={config.timezone}
            onChange={(event) => setConfig({ ...config, timezone: event.target.value })}
          >
            <option value="America/Sao_Paulo">America/Sao_Paulo</option>
            <option value="America/New_York">America/New_York</option>
            <option value="Europe/Lisbon">Europe/Lisbon</option>
          </SelectField>

          <SelectField
            id="formato-data"
            label="Formato de Data"
            value={config.formato_data}
            onChange={(event) => setConfig({ ...config, formato_data: event.target.value })}
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </SelectField>

          <SelectField
            id="idioma"
            label="Idioma"
            value={config.idioma}
            onChange={(event) => setConfig({ ...config, idioma: event.target.value })}
          >
            <option value="pt-BR">Português (Brasil)</option>
            <option value="en-US">English (US)</option>
            <option value="es-ES">Español</option>
          </SelectField>
        </SettingsSection>
      </div>

      <SaveBar salvando={salvando} onSave={handleSalvar} />
    </div>
  )
}

function TabPermissoes() {
  const [busca, setBusca] = useState('')
  const [cargo, setCargo] = useState<UsuarioCargo | 'todos'>('todos')
  const [status, setStatus] = useState<UsuarioStatus | 'todos'>('todos')
  const [pagina, setPagina] = useState(1)

  const [usuarios, setUsuarios] = useState<UsuarioResumo[]>([])
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [totalRegistros, setTotalRegistros] = useState(0)
  const [toast, setToast] = useState<{ type: ToastType; message: string } | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  async function carregar() {
    setCarregando(true)
    setErro(false)
    try {
      const resposta = await getUsuarios({
        busca: busca.trim() || undefined,
        cargo: cargo === 'todos' ? undefined : cargo,
        status: status === 'todos' ? undefined : status,
        pagina,
        limite: ITENS_POR_PAGINA,
      })
      setUsuarios(resposta.usuarios)
      setTotalPaginas(resposta.total_paginas || 1)
      setTotalRegistros(resposta.total_usuarios)
    } catch (err) {
      console.error(err)
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busca, cargo, status, pagina])

  async function alterar(usuario: UsuarioResumo, alteracao: PatchUsuarioParams) {
    try {
      await patchUsuario(usuario.id, alteracao)
      carregar()
    } catch (err) {
      console.error(err)
      setToast({ type: 'error', message: err instanceof Error ? err.message : 'Não foi possível alterar este usuário.' })
    }
  }

  return (
    <div className={styles.tabContent}>
      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}

      <CardDiv>
        <div className={styles.searchRow}>
          <SearchIcon className={styles.searchIcon} />
          <input
            type="search"
            placeholder="Buscar usuário..."
            aria-label="Buscar usuário"
            value={busca}
            onChange={(event) => {
              setBusca(event.target.value)
              setPagina(1)
            }}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.filterRow}>
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Cargo</span>
            <div className={styles.chips}>
              {CARGO_FILTERS.map((item) => (
                <FilterChip
                  key={item.value}
                  label={item.label}
                  selected={item.value === cargo}
                  onClick={() => {
                    setCargo(item.value)
                    setPagina(1)
                  }}
                />
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Status</span>
            <div className={styles.chips}>
              {STATUS_FILTERS.map((item) => (
                <FilterChip
                  key={item.value}
                  label={item.label}
                  selected={item.value === status}
                  onClick={() => {
                    setStatus(item.value)
                    setPagina(1)
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </CardDiv>

      {carregando ? (
        <CardDiv>
          <p className={styles.emptyState}>Carregando usuários...</p>
        </CardDiv>
      ) : erro ? (
        <CardDiv>
          <p className={styles.emptyState}>Não foi possível carregar os usuários.</p>
          <div className={styles.retryRow}>
            <Button fullWidth={false} onClick={carregar}>
              Tentar novamente
            </Button>
          </div>
        </CardDiv>
      ) : usuarios.length > 0 ? (
        <CardDiv>
          <PermissionTable
            usuarios={usuarios}
            onAlterarCargo={(usuario, novoCargo) => alterar(usuario, { cargo: novoCargo })}
            onAlterarStatus={(usuario, ativo) => alterar(usuario, { status: ativo ? 'ativo' : 'inativo' })}
          />

          <div className={styles.footer}>
            <span className={styles.footerText}>
              Mostrando {usuarios.length} de {totalRegistros} usuários
            </span>
            <Pagination page={pagina} totalPages={totalPaginas} onChange={setPagina} />
          </div>
        </CardDiv>
      ) : (
        <CardDiv>
          <p className={styles.emptyState}>Nenhum usuário encontrado para os filtros selecionados.</p>
        </CardDiv>
      )}
    </div>
  )
}
