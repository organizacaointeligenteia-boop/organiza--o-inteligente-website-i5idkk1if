import { Link } from 'react-router-dom'
import { usePageTitle } from '@/hooks/use-page-title'
import { usePageMeta } from '@/hooks/use-page-meta'

const NotFound = () => {
  usePageTitle('Página não encontrada')
  usePageMeta({ robots: 'noindex,nofollow' })

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-4">Página não encontrada.</p>
        <Link to="/" className="text-primary hover:underline">
          Voltar ao início
        </Link>
      </div>
    </div>
  )
}

export default NotFound
