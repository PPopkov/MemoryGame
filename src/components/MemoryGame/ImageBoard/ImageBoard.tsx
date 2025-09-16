import style from "../MemoryGame.module.scss";
import { useEffect, useState, type FC } from "react";

interface IImages {
  images: string[];
  onGameWin ?: () => void;
}

export const ImageBoard: FC<IImages> = ({ images, onGameWin  }) => {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [foundImage, setFoundImage] = useState<Record<number, boolean>>({});
  

  const handleClickImage = (index: number) => {
    if (flippedIndex != null && images[flippedIndex] === images[index]) {
      setFoundImage({ ...foundImage, [index]: true, [flippedIndex]: true });
    }
    setFlippedIndex(index);    
  };

  useEffect(() => {
    if (Object.keys(foundImage).length > 0 && Object.keys(foundImage).length === images.length) {
      setTimeout(() => {
        setFoundImage({});
        setFlippedIndex(null);
        alert('Вы победили');
        if(onGameWin){
          setTimeout(() =>{
            onGameWin()
          }, 500)
        }
      }, 1000);
    }
  }, [foundImage, images.length, onGameWin]);


  const isImageVisible = (index: number) => {
    if (foundImage[index]) {
      return true;
    }
    if (index === flippedIndex) {
      return true;
    }
    return false;
  };

 

  return (
    <div className={style.cards}>
      {images.map((image: string, index: number) =>
        isImageVisible(index) ? (
          <div className={`${style.card} ${style.selected}`} key={index}>
            <img src={image} />
          </div>
        ) : (
          <div className={style.card} key={index}>
            <div
              className={style.imagePlaceholder}
              onClick={() => handleClickImage(index)}
            >
            🎯
            </div>
          </div>
        )
      )}
    </div>
  );
};
