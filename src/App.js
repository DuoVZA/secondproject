import React from 'react';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import MainContent from './components/MainContent.js';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      theme: 'light',
    };
  }

  toggleTheme = () => {
    this.setState(prev => ({
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  render() {
    const { theme } = this.state;

    return (
      <div className={`app-wrapper theme-${theme}`}>
        <Header 
          theme={theme} 
          onToggleTheme={this.toggleTheme} 
        />

        <div className="main-layout">
          <aside className="sidebar">
            <div className="menu">
              <h3>Меню 1</h3>
              <ul>
                <li>Пункт 1</li>
                <li>Пункт 2</li>
                <li>Пункт 3</li>
              </ul>
            </div>

            <div className="menu">
              <h3>Меню 2</h3>
              <ul>
                <li>Элемент A</li>
                <li>Элемент B</li>
              </ul>
            </div>
          </aside>

          <main className="content">
            <MainContent theme={theme} />
          </main>
        </div>

        <Footer theme={theme} />
      </div>
    );
  }
}

export default App;