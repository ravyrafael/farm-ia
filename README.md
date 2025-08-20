# FarmDu.IA - Prova de Conceito

Uma aplicação web desenvolvida em Next.js que simula funcionalidades de análise farmacêutica com IA.

## 🛠️ Tecnologias

- **Next.js** (App Router)
- **React**
- **Tailwind CSS**
- **axios** para requisições
- **axios-mock-adapter** para simular API
- **OpenAI API** para análise inteligente real
- **zustand** para controle de sessão

## ⚙️ Configuração

### 1. Instalação das dependências

```bash
npm install
```

### 2. Configuração das variáveis de ambiente

Copie o arquivo `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

### 3. Configuração da OpenAI API (OBRIGATÓRIA)

⚠️ **IMPORTANTE**: As funcionalidades de análise sempre usam ChatGPT.

1. Obtenha sua chave da OpenAI em [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Substitua `your_openai_api_key_here` no arquivo `.env.local` pela sua chave real
3. Sem a chave válida, as análises de receita e exame não funcionarão

### 4. Execução

```bash
npm run dev
```

## 🔄 Modo de Operação

### ⚡ Análises com IA (Sempre Ativo)

- **Chat de Receitas** e **Análise de Exames** sempre usam OpenAI ChatGPT
- Requer chave válida da OpenAI (`OPENAI_API_KEY`)
- Fornece análises reais e inteligentes

### 🔧 Sistema Mock (Apenas Login/Dashboard)

- `NEXT_PUBLIC_USE_FAKE_API=true` - Mock apenas para login e lista de chats
- `NEXT_PUBLIC_USE_FAKE_API=false` - Para implementar autenticação real futuramente

## 📄 Páginas

1. **Landing Page** (`/`) - Apresenta a plataforma
2. **Login** (`/login`) - Autenticação (admin/1234)
3. **Dashboard** (`/dashboard`) - Lista de análises
4. **Chat** (`/chat`) - Análise de receitas
5. **Exame** (`/exame`) - Análise de exames laboratoriais

## 🔐 Credenciais de Teste

- **Usuário**: admin
- **Senha**: 1234

## 🔌 Endpoints da API

### Autenticação e Dashboard (Mock)

- `POST /login` - Autenticação simulada
- `GET /chat/list` - Lista de conversas (simulada)

### Análises com IA (OpenAI ChatGPT)

- `POST /api/chat/analise-receita` - Análise de receitas com ChatGPT
- `POST /api/chat/analise-exame` - Análise de exames com ChatGPT

## 💡 Funcionalidades

### Análise de Receitas

- Identifica possíveis efeitos colaterais
- Sugere suplementos complementares
- Orienta sobre horários de administração
- Verifica interações medicamentosas

### Análise de Exames

- Interpreta resultados laboratoriais
- Identifica deficiências
- Recomenda suplementos
- Orienta sobre acompanhamento médico

## 🚀 Próximos Passos

- [ ] Implementar OCR para leitura de imagens de exames
- [ ] Adicionar histórico de conversas
- [ ] Implementar sistema de notificações
- [ ] Adicionar dashboard de métricas
- [ ] Integrar com sistema de farmácia

## ⚠️ Aviso Legal

Esta é uma prova de conceito para fins educacionais. As análises fornecidas não substituem a consulta médica profissional.
