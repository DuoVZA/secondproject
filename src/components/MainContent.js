import React from 'react';

class MainContent extends React.Component {
  render() {
    const { theme } = this.props;

    return (
      <div className={`main-text theme-${theme}`}>
        <h1>Основной контент</h1>
        <p>
          Текст какой-то доооооооолгий. Lorem ipsum dolor sit amet, 
          consectetur adipisicing elit. Temporibus, voluptate!
        </p>
        <p>
          Ещё немного текста, чтобы было красиво и понятно, 
          что тут происходит какая-то жизнь.
        </p>
      </div>
    );
  }
}

export default MainContent;