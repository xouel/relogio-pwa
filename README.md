# Relógio de Mesa PWA

Aplicação web progressiva para exibir hora, data, dia da semana e temperatura local em uma interface de relógio digital.

O projeto funciona diretamente no navegador, pode ser instalado na tela inicial de dispositivos compatíveis e mantém a interface disponível sem conexão após o primeiro acesso.

## Recursos

- Exibição de hora em formato de 12 ou 24 horas.
- Data e dia da semana em português do Brasil.
- Consulta opcional da temperatura e das condições climáticas atuais.
- Uso da localização do dispositivo para consultar o clima local.
- Seleção de cor, fonte, unidade de temperatura e efeito neon.
- Persistência das preferências no `localStorage`.
- Instalação como PWA em navegadores compatíveis.
- Cache dos arquivos principais para uso offline.
- Layout adaptado para telas de celular, tablet e desktop.

## Tecnologias

- HTML5
- CSS3
- JavaScript no navegador
- Web App Manifest
- Service Worker e Cache API
- API de previsão do tempo [Open-Meteo](https://open-meteo.com/)

## Estrutura do projeto

```text
relogio-pwa/
├── app.js
├── icon.svg
├── index.html
├── manifest.webmanifest
├── README.md
├── service-worker.js
└── styles.css
```

## Execução local

O Service Worker e a geolocalização exigem um contexto seguro. Para testar localmente, use um servidor HTTP na pasta do projeto:

```bash
python -m http.server 8080
```

Depois, acesse `http://localhost:8080` no computador. Para acessar pelo celular, use o endereço IP do computador na mesma rede:

```text
http://IP-DO-COMPUTADOR:8080
```

## Instalação como aplicativo

1. Publique o projeto em um endereço HTTPS.
2. Abra o endereço em um navegador compatível.
3. No iPhone ou iPad, use Safari, toque em Compartilhar e selecione **Adicionar à Tela de Início**.
4. Em navegadores compatíveis no Android ou desktop, use a opção **Instalar aplicativo**.

No iPhone, o bloqueio automático pode ser desativado temporariamente em **Ajustes → Tela e Brilho → Bloqueio Automático** quando o dispositivo precisar permanecer ligado.

## Publicação na Vercel

O projeto não exige etapa de build ou dependências de servidor.

1. Importe o repositório na Vercel.
2. Selecione `Other` como framework, quando solicitado.
3. Deixe o comando de build vazio.
4. Use a raiz do repositório como diretório do projeto.
5. Execute o deploy.

A Vercel fornece HTTPS automaticamente, o que permite o uso do Service Worker e da geolocalização.

## Dados e permissões

- A localização é solicitada somente quando o usuário seleciona a atualização do clima.
- As coordenadas são enviadas à Open-Meteo para obter a previsão correspondente.
- As preferências visuais são armazenadas apenas no navegador do usuário.
- O relógio continua exibindo hora e data sem conexão. A atualização do clima exige acesso à internet.

## Licença

Este projeto não possui uma licença de software definida. Adicione uma licença ao repositório antes de permitir redistribuição ou uso por terceiros.
