import Image from 'next/image';
import Option from './component/Option';

export default function Home() {
	return (
		<div className='flex flex-col h-screen w-full justify-between'>
			<div className='flex flex-col h-full w-full'>
				<div className='flex flex-col items-center justify-center gap-8'>
					<h1 className='mt-8 text-3xl'>Computer</h1>
					<div className='flex flex-row items-center justify-between gap-8'>
						<Option image={'/rock.png'} />
						<Option image={'/paper.png'} />
						<Option image={'/scissors.png'} />
						<Option image={'/lizard.png'} />
						<Option image={'/spock.png'} />
					</div>
				</div>
			</div>

			<div className='flex flex-col w-full h-30 border-zinc-400 border-2'></div>

			<div className='flex flex-col h-full w-full'>
				<div className='flex flex-col items-center justify-center gap-8'>
					<h1 className='mt-8 text-3xl'>Player</h1>
					<div className='flex flex-row items-center justify-between gap-8'>
						<Option image={'/rock.png'} />
						<Option image={'/paper.png'} />
						<Option image={'/scissors.png'} />
						<Option image={'/lizard.png'} />
						<Option image={'/spock.png'} />
					</div>
				</div>
			</div>
		</div>
	);
}
