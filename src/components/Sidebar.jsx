import Avatar from '../img/avatar.png';
import SocialNetworks from './SocialNetworks';

import '../styles/components/sidebar.sass';

const Sidebar = () => {
  return (
    <aside id="sidebar">
        {/* <img src={Avatar} alt="Imagem desenvolverdor" /> */}
        <p className="title">Desenvolvedor</p>
        <SocialNetworks />
        <p>Informações de contados</p>
        <a href="" className="btn">Download curriculo</a>
    </aside>
  )
}

export default Sidebar