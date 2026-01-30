import Image from 'next/image';
import React from 'react';

const Option = ({ image }: { image: string }) => {
	return (
		<div className='border border-zinc-200 rounded-full w-40 h-40 flex flex-col items-center justify-center hover:bg-zinc-200 opacity-80 hover:opacity-100 hover:cursor-pointer'>
			<Image src={image} alt='image' width={80} height={80} />
		</div>
	);
};

export default Option;
