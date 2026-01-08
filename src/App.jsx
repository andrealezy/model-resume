import MainComponent from './components/MainContent';
import Sidebar from './components/Sidebar';
import SocialNetworks from './components/SocialNetworks';
import '../src/styles/components/app.sass';

function App() {

  return (
    <>
      <div id="portifolio">
        <h1>Andrealezy De Oliveira </h1>
        <Sidebar />
        <MainComponent />
      </div>
    </>
  )
}

export default App


