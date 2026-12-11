# Assistance Hard TI — Portugal ( ▲ Lisboa & Porto

Site institucional oficial da **Assistance Hard TI — Portugal** (extensão europeia da Assistance Hard TI Brasil).

🌐 **Stack:** Vite + React + TypeScript + Tailwind CSS v4 + Lucide React

## 🚀 Como atualizar o site em produção

Todos os textos, serviços, links e contatos estão centralizados em **`src/data/siteContent.ts`**.
Para qualquer alteração pedida pelo cliente:

```bash
git add -A && git commit -m "descrição da alteração"
git push
```

O deploy na Vercel é **automático a cada push** — a produção atualiza em segundos.

## 🧪 Testar localmente

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # build de produção
npm run preview    # preview do build
```

## 🖼️ Imagens

As imagens do site estão em `public/images/` (otimizadas em WebP):

| Arquivo | Descrição |
|---|---|
| `favicon.png` | Favicon oficial AH |
| `logo-ah.png` | Logo oficial Assistance Hard TI |
| `hero-ecossistema.webp` | Ecossistema 3D (hero) |
| `sistemas-dashboard.webp` | Dashboard SaaS |
| `mobile-apps.webp` | Aplicativos mobile |
| `dev-workspace.webp` | Workspace do desenvolvedor |
| `mapa-global.webp` | Mapa Brasil ↔ Portugal/Europa |
| `cloud-servidores.webp` | Infraestrutura cloud |
| `arquitetura-apis.webp` | Arquitetura de APIs |

## 📄 Licença

© Assistance Hard TI — Brasil & Portugal. Todos os direitos reservados.