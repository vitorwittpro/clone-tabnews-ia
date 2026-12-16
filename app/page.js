import { Suspense } from "react";
import { unstable_cache } from "next/cache";
import { connection } from "next/server";

const tabNewsUrl  = "https://www.tabnews.com.br";
const countFormatter = new Intl.NumberFormat("pt-BR");
const colors = ["#ffb54a", "#9ce687", "#66cffa", "#ed88a9"];

const getPublicationCount = unstable_cache(
  async () => {
    const response = await fetch(
      `${tabNewsUrl}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );
    const header = response.headers.get("x-pagination-total-rows");
    await response.body?.cancel();

    if (!response.ok || !header || !/^\d+$/.test(header)) {
      throw new Error("Resposta inválida ao consultar o total de conteúdos");
    }

    return Number(header);
  },
  ["tabnews-publication-count"],
  { revalidate: 60 },
);

async function PublicationCount() {
  await connection();
  let count;

  try {
    count = await getPublicationCount();
  } catch {
    return (
      <p className="count-message">
        O total de conteúdos está indisponível no momento.
      </p>
    );
  }

  return (
    <p className="count-message">
      <strong>{countFormatter.format(count)}</strong>
      {count === 1
        ? " conteúdo publicado no TabNews"
        : " conteúdos publicados no TabNews"}
    </p>
  );
}

const confettiCount = 400;
const confetti = (
  <div className="confetti" aria-hidden="true">
    {Array.from({ length: confettiCount }, (_, index) => (
      <span
        key={index}
        style={{
          "--left": `${2 + (index * 96) / confettiCount}%`,
          "--drift": `${((index % 9) - 4) * 18}px`,
          "--spin": `${((index % 7) - 3) * 180}deg`,
          "--delay": `${(index % 11) * 45}ms`,
          "--duration": `${1800 + (index % 8) * 170}ms`,
          "--color": colors[index % colors.length],
        }}
      />
    ))}
  </div>
);

export default function Home() {
  return (
    <main>
      {confetti}
      <article className="construction">
        <header className="terminal-header">TabNews</header>
        <div className="terminal-body">
          <h1>
            <span aria-hidden="true">&gt; </span>Em construção
          </h1>
          <p className="intro">
            Estamos, neste exato momento, reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir
            conteúdo com valor concreto.
          </p>
          <div className="publication-count" aria-live="polite">
            <Suspense
              fallback={
                <p className="count-message">
                  Consultando o total de conteúdos…
                </p>
              }
            >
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
