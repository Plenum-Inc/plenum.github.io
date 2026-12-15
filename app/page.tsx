import Contact from '@/components/Contact';
import About from '@/components/About';
import Product from '@/components/Product';
import Vision from '@/components/Vision';

export default function Home() {
  return (
    <main>
      <Vision />
      <Product />
      <About />
      <Contact />
    </main>
  );
}
