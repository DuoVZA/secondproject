import React from 'react';

class Footer extends React.Component {
  render() {
    const { theme } = this.props;

    return (
      <footer className={`footer theme-${theme}`}>
        <p>© 2025 My Awesome App. Все права защищены.</p>
        <p>Сделано с ❤️ и классовыми компонентами</p>
      </footer>
    );
  }
}

export default Footer;