"use client"
import "../styles/home.css"
import Sorting from './(lands)/sorting/page'
export default function Home() {


  return (
    <div className="">
      <div className="hero">
    <div className='hero-content title'>
      <h1 className="fs-1">Ticket in Hand, Wand at the Ready. Next Stop: Hogwarts.</h1>
        <p className="fs-4">&quot; You better change into your robes. I expect we&apos;ll be arriving soon. </p>
        </div>
      </div>
      <div className="divider"></div>
      <div className="homesec2">
        <div className="hero-content title">
          <h1 className="title">Welcome to Hogowarts</h1>
        <p className="fs-3">The start-of-term banquet will begin shortly, but before you take your seats in the Great Hall, you will be sorted into your houses. 
          While you are here, your house will be like your family. Your triumphs will earn you points, any rule-breaking and you will lose points.  </p>
         <Sorting></Sorting>
        </div>
      </div>
    </div>
  );
}
