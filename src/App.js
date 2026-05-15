import "./Style/App.css";
import { Outlet } from 'react-router-dom';
import  Header from './Shared/Header';
import  Footer from './Shared/Footer';

const App = () => {
    return (
        <div className = "App" >
            <Header/>
            <Outlet/>   
            <Footer/>
        </div>
    );
};
export default App;