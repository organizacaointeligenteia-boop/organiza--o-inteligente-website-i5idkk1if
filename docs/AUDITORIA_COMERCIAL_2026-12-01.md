# Auditoria comercial — Organização Inteligente

Data: 01/12/2026. Escopo: site existente `organizeinteligente.com.br`, projeto GoSkip FGH-OI, backend Skip Cloud e produto Kit Organização Inteligente da Kiwify. O piloto de IA é um produto separado e não foi tratado como parte do Kit.

## Diagnóstico confirmado

| Área     | Evidência                                                                                                                                                          | Situação                                                                                                  |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Oferta   | Site público e página do Kit no ar; preço anunciado R$ 29,90 à vista; CTA aponta para `pay.kiwify.com.br/cS6LHAp`                                                  | Fluxo de entrada ativo                                                                                    |
| Checkout | Link abre checkout Kiwify com Pix, cartão e boleto; produto correto ativo por R$ 29,90                                                                             | Pagamento real não executado nesta auditoria                                                              |
| Entrega  | Produto Kiwify `971a9ed0-ab9f-11f1-94f2-15de09340188` vinculado à área de membros; aula com vídeo de 1min12s, PDF de 4,18 MB e apresentação de 10,42 MB publicados | Configuração e arquivos confirmados; acesso efetivo do comprador e email de entrega não homologados       |
| PDF      | Cópia baixada da Kiwify confere byte a byte com o arquivo local (SHA-256 `f29a9159740cdd4f5a957e1e9860135ceadaaac6e2c79fa01289c553e5730961`); 26 páginas           | Conteúdo entregue corresponde ao material existente                                                       |
| Backend  | Skip Cloud ativo, cinco coleções, 18 artigos, 14 inscritos, um usuário administrador, 10 rotas de API                                                              | Cadastro público de usuários e gravação direta de leads estavam abertos; regras restringidas nesta sessão |
| Código   | Export atual do GoSkip v0.0.75 e checkout GitHub têm os mesmos arquivos-fonte (diferenças apenas de metadados de versão)                                           | Correções implementadas em worktree separado; editor GoSkip não sincroniza automaticamente com o GitHub   |

## Problemas encontrados e correções

1. **Cadastro público em uma coleção de administração.** A regra `users.createRule` estava pública. Foi restringida no Skip Cloud e sua persistência foi verificada ao reabrir a regra. No código, removi `/signup`, o link de cadastro e a função pública de inscrição; acrescentei migração que bloqueia o cadastro direto.
2. **Criação direta de inscritos sem validação da rota.** A regra `newsletter_subscribers.createRule` estava pública. Foi restringida no Skip Cloud e verificada. As rotas existentes de inscrição continuam listadas no painel; a próxima homologação deve conferir o diagnóstico com consentimento e a persistência do lead.
3. **API administrativa autorizava qualquer usuário autenticado.** Os hooks de artigos e a leitura de inscritos ganharam checagem do único administrador existente e de email verificado. A interface também bloqueia outros usuários. A nova proteção do hook ainda depende de implantação do código.
4. **HTML do blog era renderizado sem filtragem.** Adicionei sanitização por lista de elementos e URLs permitidos antes da renderização. Links externos recebem proteção `noopener noreferrer`.
5. **Comunicação e interface imprecisas.** Corrigi link de ferramenta sem arquivo, contagens fictícias de downloads, texto do formulário de contato que só abre o programa de email, página 404 em inglês e um erro de digitação nos Termos.
6. **Imagem de compartilhamento genérica e imagens externas frágeis.** Criei imagem de marca 1200 × 630 para OG/Twitter e fallback local para imagens de artigos.
7. **Metadados de páginas.** Corrigi URL absoluta da imagem social, canonical de artigo durante o carregamento, metadados de Termos/Privacidade e `noindex` em Login/Admin/404. Por ser uma SPA, a prévia social específica de cada artigo ainda depende de validar como os robôs executam JavaScript ou de renderização prévia no servidor.

## Validação técnica

- TypeScript: passou.
- Build de produção Vite: passou.
- Lint: sem erros; avisos herdados.
- Vitest: 269 aprovados, 14 falhas de 283. Antes das correções, eram 240 aprovados e 42 falhas em 282 testes. A maioria das falhas restantes pertence a testes antigos do piloto de IA; quatro são testes antigos da oferta e do conteúdo que precisam ser revisados contra o texto atual. A suíte geral não está verde.
- Migrações PocketBase 0.40.5 em base temporária: todas aplicadas, inclusive a nova restrição.
- Teste HTTP local do backend: não executado porque o ambiente de execução bloqueou abertura de porta local. Não foi substituído por alegação de teste em produção.

## Para fechar a liberação comercial

1. **Sincronizar as correções de código ao projeto GoSkip e publicar a versão corrigida.** O editor mostra `Conectar GitHub`, mas não há sincronização atual nem importação direta observada. O site público continua na versão anterior às alterações locais. A correção de regras do Skip Cloud já está ativa.
2. **Homologar uma compra ponta a ponta com o titular:** pagamento real, recebimento do email, criação de acesso à área de membros, abertura do vídeo, PDF e apresentação, e política de reembolso. A auditoria não executou transação financeira.
3. **Verificar operação de contato e marketing:** entrega de `contato@organizacaointeligente.com.br` e integração RD Station após um teste de consentimento. A presença das rotas não substitui o teste de recebimento.
4. **Revisar os 14 testes restantes** e distinguir expectativas de versões antigas de defeitos atuais, especialmente no piloto separado. Não incluir esse piloto na oferta do Kit até ter cobrança, autenticação, servidor e entrega próprios homologados.

Nenhuma senha ou chave precisa ser enviada por chat. A abertura da seção de Segredos do GoSkip foi recusada pela revisão automática por poder revelar credenciais; a proteção do administrador foi implementada usando o identificador do usuário já existente, sem acessar segredos.
