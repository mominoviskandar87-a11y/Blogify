import React from 'react'


function Home() {
  return (
    <>
    <header>
        <nav className="navbar flex pl-[50px]  pr-[50px] justify-around pt-[18px] pb-[18px] text-center ">
            <div className="rasm">
                <img src="./Link.svg" alt="" className="rsm" />
            </div>
            <div className="links flex gap-[32px] font-medium text-sm text-black text-center justify-center">
                <a href="" className="link pt-[10px] pl-[16px] pr-[16px] pb-[10px]">Home</a>
                <a href="" className="link pt-[10px] pl-[16px] pr-[16px] pb-[10px]">Posts</a>
                <a href="" className="link bg-blue-400 rounded-xl pt-[10px] pl-[16px] pr-[16px] pb-[10px]">Login</a>
            </div>
        </nav>
    </header>

    <main>
        <section className='sec1 bg-[#F1F1FE]'>
            <div className="korinish flex pl-[50px]  pr-[50px] pt-[128px] pb-[128px] gap-[48px] ">
                <div className="teks w-[584px]">
                    <h1 className="hh font-bold text-6xl pb-[24px]">Create, Read, Inspire.</h1>
                    <p className="pp text-xl w-[489px] font-normal text-[#6B7280] pb-[24px]">Discover stories written by amazing people. Share your knowledge and inspire others with your unique perspective.</p>
                    <div className="btn1 flex gap-[16px]">
                        <button className='btnn bg-[#4346EF] pt-[12px] pl-[32px] pr-[32px] pb-[12px] font-medium text-base  rounded-xl'>Explore Posts</button>
                        <button className='btnn2 bg-white pt-[12px] pl-[32px] pr-[32px] pb-[12px] font-medium text-base rounded-xl'>Get Started</button>
                    </div>
                </div>
                <div className="hero">
                    <img src="./Hero.png" alt="" />
                </div>
            </div>
        </section>

        <section className="sec2  bg-white  ">
            <div className="korinishh pl-[50px]  pr-[50px] pt-[128px] pb-[128px] ">
                <div className="matn">
                    <h1 className="hh1">Why Choose Blogify?</h1>
                    <p className="pp1">Built with modern technologies and best practices to provide the best blogging experience.</p>                    
                </div>
                <div className="dataa">
                    
                </div>
            </div>
        </section>
    </main>
    </>
  )
}

export default Home