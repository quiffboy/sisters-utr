import { Header } from "./components/header";
import { About } from "./components/about";
import { Gallery } from "./components/gallery";
import { Footer } from "./components/footer";


function App() {
  return (
    <>
      <Header />
      <main>
        <About />
        <Gallery />
      </main>
      <Footer />
    </>
  )
}

export default App