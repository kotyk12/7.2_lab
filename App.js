import React, { Component } from 'react';

function Header() {
  return (
    <header className="header">
      <h2>Кот Катерина Іванівна</h2>
      <div className="info-section">
        <p><strong>Народилась:</strong> 15.01.2005 року, с. Антонівка</p>
      </div>
      <div className="info-section">
        <p><strong>Освіта:</strong> Навчаюсь в Київському політехнічному інституті імені Ігоря Сікорського</p>
      </div>
    </header>
  );
}

// Content компонент (class)
class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      titleColorState: 0,
      descriptionColorState: 0
    };
  }

  handleTitleClick = () => {
    this.setState(prevState => ({
      titleColorState: (prevState.titleColorState + 1) % 3
    }));
  }

  handleDescriptionClick = () => {
    this.setState(prevState => ({
      descriptionColorState: (prevState.descriptionColorState + 1) % 3
    }));
  }

  getTitleClassName = () => {
    const { titleColorState } = this.state;
    let className = 'clickable';
    if (titleColorState === 1) {
      className += ' color-state-1-element8';
    } else if (titleColorState === 2) {
      className += ' color-state-2-element8';
    }
    return className;
  }

  getDescriptionClassName = () => {
    const { descriptionColorState } = this.state;
    let className = 'city-description clickable';
    if (descriptionColorState === 1) {
      className += ' color-state-1-element9';
    } else if (descriptionColorState === 2) {
      className += ' color-state-2-element9';
    }
    return className;
  }

  render() {
    return (
      <div className="content">
        <h3>Моє хобі</h3>
        <ul>
          <li>Читання книг та художньої літератури</li>
          <li>Фотографування природи та міських пейзажів</li>
          <li>Подорожі по Україні</li>
        </ul>

        <h3>Мої улюблені книги</h3>
        <ol>
          <li>"Тіні забутих предків" - Михайло Коцюбинський</li>
          <li>"Маленький принц" - Антуан де Сент-Екзюпері</li>
        </ol>

        <h3 
          id="favorite-city-title" 
          className={this.getTitleClassName()}
          onClick={this.handleTitleClick}
        >
          Моє улюблене місто
        </h3>

        <div 
          className={this.getDescriptionClassName()}
          onClick={this.handleDescriptionClick}
        >
          <p>
            Львів - це чарівне місто, яке вражає своєю архітектурою та особливою атмосферою. 
            Старовинні вулички, затишні кав'ярні, багата культурна спадщина та гостинні люди 
            роблять це місто унікальним. Кожен куточок Львова дихає історією, а сучасне життя 
            гармонійно поєднується з давніми традиціями. Особливо вражає площа Ринок з її 
            архітектурними пам'ятками та незабутній вид з ратушної вежі на весь центр міста.
          </p>
        </div>

        <div className="instructions">
          <p><strong>Інструкції:</strong></p>
          <ul>
            <li>Клікніть на заголовок "Моє улюблене місто" для зміни кольорів</li>
            <li>Клікніть на опис міста для зміни кольорів</li>
            <li>Використовуйте кнопки для керування зображеннями</li>
          </ul>
        </div>
      </div>
    );
  }
}

function Image() {
  const [images, setImages] = React.useState([]);
  const imageUrl = 'https://hotel-edem.lviv.ua/wp-content/uploads/2019/07/ukraina-lviv-teatr-opery-i-baletu.jpg';

  const addImage = () => {
    const newImage = {
      id: images.length > 0 ? Math.max(...images.map(img => img.id)) + 1 : 1,
      scale: 1
    };
    setImages([...images, newImage]);
  };

  const enlargeImage = () => {
    if (images.length > 0) {
      const updatedImages = [...images];
      const lastImage = updatedImages[updatedImages.length - 1];
      lastImage.scale = Math.min(lastImage.scale + 0.2, 2);
      setImages(updatedImages);
    }
  };

  const reduceImage = () => {
    if (images.length > 0) {
      const updatedImages = [...images];
      const lastImage = updatedImages[updatedImages.length - 1];
      lastImage.scale = Math.max(lastImage.scale - 0.2, 0.4);
      setImages(updatedImages);
    }
  };

  const removeImage = () => {
    if (images.length > 0) {
      setImages(images.slice(0, -1));
    }
  };

  const hasImages = images.length > 0;

  return (
    <div className="image-section">
      <h3>Львівський театр опери та балету</h3>
      
      <div id="images-container">
        {images.map((img) => (
          <img
            key={img.id}
            src={imageUrl}
            alt="Львівський театр опери та балету"
            className="city-image"
            style={{ transform: `scale(${img.scale})` }}
          />
        ))}
      </div>

      <div className="button-container">
        <button onClick={addImage} className="btn btn-add">
          Додати зображення
        </button>
        <button 
          onClick={enlargeImage} 
          className="btn btn-enlarge"
          disabled={!hasImages}
        >
          Збільшити
        </button>
        <button 
          onClick={reduceImage} 
          className="btn btn-reduce"
          disabled={!hasImages}
        >
          Зменшити
        </button>
        <button 
          onClick={removeImage} 
          className="btn btn-remove"
          disabled={!hasImages}
        >
          Видалити зображення
        </button>
      </div>

      <p className="city-link">
        <a href="https://city-adm.lviv.ua/" target="_blank" rel="noopener noreferrer">
          Офіційний сайт міста Львова
        </a>
      </p>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <Header />
      <Content />
      <Image />
      <style jsx>{`
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 20px;
          line-height: 1.6;
          background-color: #f4f4f4;
        }

        .container {
          max-width: 800px;
          margin: 0 auto;
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        .header h2 {
          color: #2c3e50;
          border-bottom: 2px solid #3498db;
          padding-bottom: 10px;
        }

        h3 {
          color: #34495e;
          margin-top: 25px;
        }

        ul, ol {
          padding-left: 25px;
        }

        li {
          margin: 8px 0;
        }

        .info-section {
          margin: 20px 0;
        }

        .clickable {
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 10px;
          border-radius: 5px;
        }

        .city-description {
          margin: 20px 0;
          padding: 15px;
          border-radius: 5px;
        }

        .color-state-1-element8 {
          background-color: #FFD700 !important;
          color: #000080 !important;
        }

        .color-state-2-element8 {
          background-color: #90EE90 !important;
          color: #8B0000 !important;
        }

        .color-state-1-element9 {
          background-color: #FF6B6B !important;
          color: #FFFFFF !important;
        }

        .color-state-2-element9 {
          background-color: #4ECDC4 !important;
          color: #2C3E50 !important;
        }

        .image-section {
          margin-top: 30px;
        }

        #images-container {
          margin-bottom: 20px;
          text-align: center;
        }

        .city-image {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
          margin-bottom: 15px;
          transition: transform 0.3s ease;
        }

        .button-container {
          display: flex;
          gap: 10px;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        .btn {
          padding: 10px 20px;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 14px;
          font-weight: bold;
          transition: background-color 0.3s;
        }

        .btn:disabled {
          background-color: #95a5a6;
          cursor: not-allowed;
        }

        .btn-add {
          background-color: #3498db;
        }

        .btn-add:hover:not(:disabled) {
          background-color: #2980b9;
        }

        .btn-enlarge {
          background-color: #2ecc71;
        }

        .btn-enlarge:hover:not(:disabled) {
          background-color: #27ae60;
        }

        .btn-reduce {
          background-color: #f39c12;
        }

        .btn-reduce:hover:not(:disabled) {
          background-color: #e67e22;
        }

        .btn-remove {
          background-color: #e74c3c;
        }

        .btn-remove:hover:not(:disabled) {
          background-color: #c0392b;
        }

        a {
          color: #3498db;
          text-decoration: none;
        }

        a:hover {
          text-decoration: underline;
        }

        .city-link {
          text-align: center;
          font-size: 0.9em;
          color: #666;
        }

        .instructions {
          margin-top: 30px;
          padding: 15px;
          background-color: #ecf0f1;
          border-radius: 5px;
          font-size: 0.9em;
        }

        .instructions ul {
          margin-top: 10px;
          padding-left: 20px;
        }
      `}</style>
    </div>
  );
}

export default App;