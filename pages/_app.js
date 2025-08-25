import 'bootstrap/dist/css/bootstrap.min.css';
import "../styles/globals.css"; 
import { useEffect } from 'react';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');

    const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 70, 
          behavior: 'smooth'
        });
      }
    });
  });

  }, []);

  return <Component {...pageProps} />;
}


