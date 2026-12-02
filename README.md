# TabNews em construção

Página inicial em Next.js que mostra o total de publicações do TabNews. O servidor reutiliza a última consulta bem-sucedida à API pública e tenta atualizá-la após 60 segundos quando há um novo acesso.

Requer Node.js 20.9 ou superior.

```sh
npm install
npm run dev
```

Abra http://localhost:3000.

Para rodar em produção, use uma hospedagem com suporte a Next.js.

```sh
npm run build
npm start
```
