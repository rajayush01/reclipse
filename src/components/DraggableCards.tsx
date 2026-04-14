import React, { useState } from 'react';
import { GripVertical, Plus, X, ExternalLink } from 'lucide-react';

interface Card {
  id: number;
  title: string;
  image: string;
  description: string;
  link: string;
  position: {
    x: number;
    y: number;
  };
}

interface DraggableCardProps {
  card: Card;
  onDelete: (id: number) => void;
  onBringToFront: (id: number) => void;
  zIndex: number;
  onClick: (card: Card) => void;
}

const sampleCards = [
  {
    id: 1,
    title: 'Mountain Sunset',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    description: 'Beautiful sunset over mountain peaks',
    link: '#'
  },
  {
    id: 2,
    title: 'Ocean Waves',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=300&fit=crop',
    description: 'Peaceful ocean waves at the beach',
    link: '#'
  },
  {
    id: 3,
    title: 'Forest Path',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
    description: 'A serene path through the forest',
    link: '#'
  },
  {
    id: 4,
    title: 'City Lights',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop',
    description: 'Vibrant city skyline at night',
    link: '#'
  },
];

function DraggableCard({
  card,
  onDelete,
  onBringToFront,
  zIndex,
  onClick,
}: DraggableCardProps) {
    const [position, setPosition] = useState(card.position);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);

const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
  const target = e.target as HTMLElement;

  if (target.closest('button')) return;

  onBringToFront(card.id);
  setIsDragging(true);
  setHasMoved(false);

  setDragStart({
    x: e.clientX - position.x,
    y: e.clientY - position.y,
  });
};

const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
      setHasMoved(true);
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
  const target = e.target as HTMLElement;

  if (!hasMoved && !target.closest('button')) {
    onClick(card);
  }
};

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragStart]);

  return (
    <div
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: zIndex,
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: '-150px',
        marginTop: '-175px'
      }}
      className={`bg-white rounded-2xl shadow-2xl w-80 transition-all overflow-hidden ${
        isDragging ? 'shadow-purple-500/50 scale-105' : 'hover:shadow-purple-300/30'
      }`}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <div className="relative group">
        <img 
          src={card.image} 
          alt={card.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(card.id);
            }}
            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
          >
            <X size={16} />
          </button>
        </div>
        <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white p-1.5 rounded-full">
          <GripVertical size={16} />
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center justify-between">
          {card.title}
          <ExternalLink size={18} className="text-purple-500" />
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          {card.description}
        </p>
        
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3 text-xs text-gray-600">
          <span className="font-semibold">Position:</span> X: {Math.round(position.x)}px, Y: {Math.round(position.y)}px
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
    </div>
  );
}

export default function DraggableCards() {
const [cards, setCards] = useState<Card[]>([
      { ...sampleCards[0], position: { x: -200, y: -100 } },
    { ...sampleCards[1], position: { x: 200, y: -100 } },
  ]);
  const [maxZIndex, setMaxZIndex] = useState(cards.length);
  const [zIndices, setZIndices] = useState(
    Object.fromEntries(cards.map((card, i) => [card.id, i]))
  );
const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  const addCard = () => {
    const unusedCards = sampleCards.filter(
      sample => !cards.find(card => card.id === sample.id)
    );
    
    if (unusedCards.length === 0) {
      alert('All cards have been added!');
      return;
    }

    const randomCard = unusedCards[Math.floor(Math.random() * unusedCards.length)];
    const newCard = {
      ...randomCard,
      position: { 
        x: Math.random() * 300 - 150, 
        y: Math.random() * 200 - 100 
      }
    };
    setCards([...cards, newCard]);
    setZIndices({ ...zIndices, [newCard.id]: maxZIndex });
    setMaxZIndex(maxZIndex + 1);
  };

  const deleteCard = (id:number) => {
    setCards(cards.filter(card => card.id !== id));
    const newZIndices = { ...zIndices };
    delete newZIndices[id];
    setZIndices(newZIndices);
  };

  const bringToFront = (id:number) => {
    setZIndices({ ...zIndices, [id]: maxZIndex });
    setMaxZIndex(maxZIndex + 1);
  };

  const handleCardClick = (card:Card) => {
    setSelectedCard(card);
  };

  const closeModal = () => {
    setSelectedCard(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e8dfd3] via-[#e8dfd3] to-[#e8dfd3] relative overflow-hidden">
      <div className="absolute top-6 left-6 z-50">
        <button
          onClick={addCard}
          className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-3 px-6 rounded-full shadow-2xl flex items-center gap-2 transition-all hover:scale-105"
        >
          <Plus size={20} />
          Add Card
        </button>
        <div className="mt-3 bg-white/90 backdrop-blur rounded-lg px-4 py-2 shadow-lg">
          <p className="text-sm text-gray-700">
            <span className="font-bold">{cards.length}</span> card{cards.length !== 1 ? 's' : ''}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Click to view • Drag to move
          </p>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p className="text-black/10 text-9xl font-bold">ORIGINALS</p>
      </div>

      {cards.map(card => (
        <DraggableCard
          key={card.id}
          card={card}
          onDelete={deleteCard}
          onBringToFront={bringToFront}
          zIndex={zIndices[card.id] || 0}
          onClick={handleCardClick}
        />
      ))}

      {selectedCard && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img 
                src={selectedCard.image} 
                alt={selectedCard.title}
                className="w-full h-96 object-cover"
              />
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                {selectedCard.title}
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                {selectedCard.description}
              </p>
              <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2">
                <ExternalLink size={20} />
                View Full Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}