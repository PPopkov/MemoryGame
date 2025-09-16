import { useCallback, useEffect, useState, type FC } from "react";
import { ImageBoard } from "./ImageBoard/ImageBoard";
import { shuffle } from "lodash";

interface IMemoryGame{
  images: string[]
}
export const MemoryGame: FC<IMemoryGame> = ({images}) => {

  const [gameImages, setGameImages] = useState<string[]>([]);
  const [gameKey, setGameKey] = useState(0)

  const gameRestart = useCallback(() =>{
    const shuffled = shuffle([...images, ...images]);
    setGameImages(shuffled);
    setGameKey(prev => prev + 1);
    
  }, [images])

  useEffect(() => {
    const shuffled = shuffle([...images, ...images]);
    setGameImages(shuffled);
  }, [images])
  
  return (
    <ImageBoard key={gameKey} images={gameImages} onGameWin={gameRestart}/>
  );
};
