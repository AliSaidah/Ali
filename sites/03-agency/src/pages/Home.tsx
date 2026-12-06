import { Hero } from '../components/Hero';
import { Builder } from '../components/Builder';
import { Included, Faq, Final } from '../components/Sections';
import { Pains, BeforeAfter, Offer, Example } from '../components/Sell';

/* Página inicial: a página de venda, na ordem definida pelo usuário. */
export default function Home() {
  return (
    <>
      <Hero />
      <Pains />
      <BeforeAfter />
      <Example />
      <Builder />
      <Included />
      <Offer />
      <Faq />
      <Final />
    </>
  );
}
