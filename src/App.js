
import './App.css';
import  "./style/LandingPage.css"
import NavigationBar from './components/NavigationBar';
import Intro from './components/Intro';
import Superhero from './components/Superhero';
import List from './components/List';
import Footer from './components/Footer';

const App = () => {
  return (
    <div>
      <div className='myBG border'>
        <NavigationBar/>
        <Intro/>
      </div>

      {/* BUKA SECSION SUPERHERO */}
      <div className='superhero'>
        <Superhero/>
      </div>

      {/* BUKA SECSION SUPERHERO */}
      <div className='superhero'>
        <List/>
      </div>
      {/* BUKA SECSION SUPERHERO */}
      <div className='superhero'>
        <Footer/>
      </div>
    </div>
      
  )
}

export default App