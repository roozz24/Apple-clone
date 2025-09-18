import Nav from './components/Navbar';
import Hero from './components/Hero';
import Section from './components/Section';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black">
      <Nav />
      <main>
        <Hero />
        <Section
          title="iPhone 17"
          subtitle="Newphoria."
          bgImage="https://m.media-amazon.com/images/I/61NBcHAmCpL._SL1500_.jpg"
          textColor="black"
        />
        <Section
          title="MacBook Air"
          subtitle="Lean, Mean, M3 Machine."
          bgImage="https://macsolveonline.com/wp-content/uploads/2022/11/2-9.jpg"
          textColor="black"
        />
        <Section
          title="Apple Watch Series 6"
          subtitle="Performance."
          bgImage="https://www.apple.com/newsroom/images/product/watch/standard/Apple_delivers-apple-watch-series-6_09152020_big.jpg.large.jpg"
          textColor="white"
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;