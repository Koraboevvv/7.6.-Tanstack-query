import { memo } from 'react';
import { Link, useRoutes } from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';
import Contact from './pages/contact';

const App = () => {
  return (
    <div className="App">
      <Link to={"/"}>Home</Link>
      <Link to={"/contact"}>Contact</Link>
      <Link to={"/about"}>About</Link>
      {
        useRoutes([
          {path:"/", element:<Home/>},
          {path:"/contact", element:<Contact/>},
          {path:"/about", element:<About/>},
        ])
      }
    </div>
  );
};

export default memo(App);