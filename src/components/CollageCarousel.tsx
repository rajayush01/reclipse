import React, { useEffect, useState } from 'react';
import img1 from '../assets/img1.webp';
import img2 from '../assets/img2.webp';
import img3 from '../assets/img3.webp';
import img4 from '../assets/img4.webp';
import img5 from '../assets/img5.webp';
import img6 from '../assets/img6.webp';
import img7 from '../assets/img7.webp';
import img8 from '../assets/img8.webp';
import img9 from '../assets/img9.webp';
import img10 from '../assets/img10.webp';
import img11 from '../assets/img11.webp';
import img12 from '../assets/img12.webp';
import img13 from '../assets/img13.webp';
import img14 from '../assets/img14.webp';
import img15 from '../assets/img15.webp';

const CollageCarousel = () => {
	const [currentOffset, setCurrentOffset] = useState(0);
	const baseImages = [
		img1, img2, img3, img4, img5,
		img6, img7, img8, img9, img10,
		img11, img12, img13, img14, img15
	];
	const allImages = [...baseImages, ...baseImages, ...baseImages];

	const COLUMNS_VISIBLE = 6;
	const ROWS = 3;
	const ITEMS_PER_COLUMN = ROWS;
	const SCROLL_SPEED = 1;
	const AUTO_SCROLL_INTERVAL = 3000; // ms

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentOffset(prev => {
				const next = prev + SCROLL_SPEED;
				const resetPoint = baseImages.length / ITEMS_PER_COLUMN;
				return next >= resetPoint ? 0 : next;
			});
		}, AUTO_SCROLL_INTERVAL);
		return () => clearInterval(interval);
	}, [baseImages.length]);

	const createColumns = () => {
		const columns = [];
		for (let colIndex = 0; colIndex < COLUMNS_VISIBLE + 2; colIndex++) {
			const columnItems = [];
			for (let rowIndex = 0; rowIndex < ROWS; rowIndex++) {
				const imageIndex = ((currentOffset + colIndex) * ITEMS_PER_COLUMN + rowIndex) % allImages.length;
				const image = allImages[imageIndex];
				if (image) {
					columnItems.push({ image, key: `${currentOffset + colIndex}-${rowIndex}` });
				}
			}
			columns.push({ items: columnItems, key: `col-${currentOffset}-${colIndex}` });
		}
		return columns;
	};

	const columns = createColumns();

	return (
		<div className="w-full h-[900px] md:h-[800px] sm:h-[700px] bg-gradient-to-br from-slate-100 to-stone-200 relative overflow-hidden">
			<div className="relative w-full h-full overflow-hidden">
				<div
					className="flex h-full p-0"
					style={{
						transform: `translateX(0%)`,
						width: `${((COLUMNS_VISIBLE + 2) * 100) / COLUMNS_VISIBLE}%`
					}}
				>
					{columns.map((column, colIdx) => (
						<div key={column.key} className="flex flex-col flex-1 min-w-0">
							{column.items.map((item, itemIndex) => (
								<div key={item.key} className="relative overflow-hidden flex-1">
									<img
										src={item.image}
										alt={`Gallery item ${item.key}`}
										className="w-full h-full object-cover"
										loading="lazy"
									/>
								</div>
							))}
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default CollageCarousel;