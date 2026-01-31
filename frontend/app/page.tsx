import Task from '@/components/task';
import Hero from '../components/hero'

export default function Home() {
  let text : string = 'hello world';

  return (
    <div className="p-10 w-full h-[calc(100vh-40px)] space-y-5 flex flex-col sm:block justify-between">
      <Hero />
      <div className="p-4 h-[80%] w-full flex flex-col justify-between sm:flex-row items-center space-y-7">
        <div className="p-3 bg-black/30 flex rounded-[10px] montserrat w-full sm:w-[40%]">
          <input 
          type='text'
          className='bg-transparent rounded-2xl p-2 outline-none w-[80%]'
          />
          <button className="bg-yellow-500 hover:bg-yellow-400 transition-all duration-300 font-bold p-2 shadow-2xs rounded-xl tracking-wide cursor-pointer">
            + Add
          </button>
        </div>
        <div className="w-full sm:border-none border border-yellow-800 sm:p-0 p-2 rounded-xl sm:w-[50%] h-full flex flex-col justify-center space-y-5">
          <Task />
        </div>
      </div>
    </div>
  );
}
