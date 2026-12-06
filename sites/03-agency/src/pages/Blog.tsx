import { posts, readMinutes, type Post } from '../posts';
import { contact } from '../content';
import { PageHero, Rows, Prose, Accordion } from '../components/Page';
import { Final } from '../components/Sections';
import { Arrow, Dot } from '../components/Chrome';

const blog = { path: '/blog/', label: 'Blog' };
const date = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
const rows = (list: Post[]) => list.map((p) => ({ href: `/blog/${p.slug}/`, title: p.title, text: p.description, meta: `${p.tag} · ${readMinutes(p)} min de leitura` }));

export function BlogIndex() {
  return (
    <>
      <PageHero crumbs={[blog]} title={[[{ t: 'Blog para' }], [{ t: 'clínicas de' }], [{ t: 'estética', em: true }, { dot: true }]]} lead="Site, Google, Instagram, IA e as regras da saúde, explicados para quem cuida de uma clínica." cta={false} />
      <section className="block block--tight">
        <div className="wrap"><Rows items={rows(posts)} /></div>
      </section>
      <Final />
    </>
  );
}

export function PostPage({ post }: { post: Post }) {
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <>
      <PageHero crumbs={[blog, { path: `/blog/${post.slug}/`, label: post.title }]} title={post.title} cta={false} small>
        <p className="post-meta"><span>{post.tag}</span><time dateTime={post.date}>{date(post.date)}</time><span>{readMinutes(post)} min de leitura</span><span>Por 03 Agency</span></p>
      </PageHero>
      <article className="post">
        <div className="wrap post-grid">
          <aside className="post-side" aria-label="Resumo">
            <div className="summary" data-fade>
              <p className="summary-label">Resumo</p>
              <p>{post.summary}</p>
            </div>
            <a className="btn btn--violet post-cta" href={contact.href} target="_blank" rel="noopener noreferrer">Prévia grátis do seu site <Arrow /></a>
          </aside>
          <div className="post-body">
            <Prose blocks={post.body} />
            <section className="post-faq" aria-labelledby="post-faq-t">
              <h2 id="post-faq-t" className="post-faq-title">Perguntas sobre o tema<Dot /></h2>
              <Accordion items={post.faq} idPrefix="pq" />
            </section>
          </div>
        </div>
      </article>
      <section className="block block--tight">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow" data-fade>Continue lendo</p>
            <h2 className="title title--md" data-split>Outros <span className="nw"><em>artigos</em><Dot /></span></h2>
          </div>
          <Rows items={rows(others)} />
        </div>
      </section>
      <Final />
    </>
  );
}
