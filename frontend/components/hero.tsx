import { Fragment } from "react/jsx-runtime";

const Hero= ()=>{
      const numbers : {total: number, done: number}={total: 4, done:1};

      return(
        <div className="w-full flex flex-col sm:flex-row sm:justify-between space-y-5 sm:space-y-0 h-[20%]">
        <div className="sm:text-start text-center">
          <h1 className="montserrat text-4xl font-bold tracking-widest">To Do</h1>
          <h1 className="montserrat text-7xl font-black">FLOW</h1>
        </div>
        <div className="border border-black/30 bg-black rounded-[10px] p-3 flex items-center justify-between sm:space-x-3">
          {[{num: numbers.total, text: "TOTAL"}, {num:numbers.done, text: "DONE"}]
          .map((score, i)=>{
            return(
              <Fragment key={i}>
            <div key={i} className="">
            <h1 className="montserrat text-center text-amber-300 font-semibold text-2xl">
              {score.num}
            </h1>
            <p className="text-gray-400 text-[15px]">{score.text}</p>
          </div>
          {i===0 && <span key={i+2} className="montserrat text-gray-400">/</span>}
              </Fragment>
            )
          })}
        </div>
      </div>
      )
}

export default Hero