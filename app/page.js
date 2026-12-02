import { Suspense } from 'react';

const tabNewsUrl = 'https://www.tabnews.com.br';
const colors = ['#ffb54a', '#9ce687', '#66cffa', '#ed88a9'];

async function PublicationCount() {
  let total = null;

  try {
    const response = await fetch(
      `${tabNewsUrl}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { cache: 'no-store', signal: AbortSignal.timeout(5000) },
    );
    const header = response.headers.get('x-pagination-total-rows');

    if (response.ok && header && /^\d+$/.test(header)) {
      total = new Intl.NumberFormat('pt-BR').format(Number(header));
    }
    await response.body?.cancel();
  } catch {
    // A página pode continuar disponível durante uma falha da API.
  }

  return total === null ? (
    <p className="count-message">O total de conteúdos está indisponível no momento.</p>
  ) : (
    <p className="count-message">
      <strong>{total}</strong>
      {total === '1' ? ' conteúdo publicado no TabNews' : ' conteúdos publicados no TabNews'}
    </p>
  );
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 48 }, (_, index) => (
        <span
          key={index}
          style={{
            '--left': `${2 + ((index * 37) % 96)}%`,
            '--drift': `${(index % 9 - 4) * 18}px`,
            '--spin': `${(index % 7 - 3) * 180}deg`,
            '--delay': `${(index % 11) * 45}ms`,
            '--duration': `${1800 + (index % 8) * 170}ms`,
            '--color': colors[index % colors.length],
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <Confetti />
      <article className="construction">
        <header className="terminal-header">TabNews</header>
        <div className="terminal-body">
          <h1><span aria-hidden="true">&gt; </span>Em construção</h1>
          <p className="intro">
            Estamos, neste exato momento, reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir conteúdo
            com valor concreto.
          </p>
          <div className="publication-count" aria-live="polite">
            <Suspense fallback={<p className="count-message">Consultando o total de conteúdos…</p>}>
              <PublicationCount />
            </Suspense>
          </div>
          <a href={tabNewsUrl}>
            Acessar o TabNews oficial <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </main>
  );
}
