import React from 'react'
import { posts } from '../../data/posts'
import { blogposts } from '../../data/posts'


function Home() {
  return (
    <>
    <header>
        <nav className="navbar flex pl-[50px]  pr-[50px] justify-between pt-[18px] pb-[18px] text-center ">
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
                    <h1 className="hh1 font-bold text-4xl pb-[18px] flex text-center justify-center">Why Choose Blogify?</h1>
                    <div className='wer flex text-center justify-center'>
                        <p className="pp1 font-normal max-w-2xl  pb-[64px] text-lg">Built with modern technologies and best practices to provide the best blogging experience.</p>                    
                    </div>
                </div>
                <div className="dataa">
                    <section className="bg-white px-4 py-12">
                        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-3">
                          {posts.map(({ id, img,  title, description }) => (
                         <div key={id} className="rounded-xl border border-gray-200 bg-white p-6">
                         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50">
                           <img className="h-5 w-5 text-indigo-600" />
                         </div>
                            <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
                            <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>
                         </div>
                          ))}
                        </div>
                    </section>

                </div>
            </div>
        </section>

        <section className="sec3">
            <div className="chegara pl-[50px]  pr-[50px] pt-[128px] pb-[128px] ">
                <div className="yozuv flex justify-between pb-[48px]">
                    <div className="teks">
                        <h1 className="wert font-bold text-4xl pb-[8px]">Latest Posts</h1>
                        <p className="poiy font-normal text-lg text-[#6B7280]">Check out our most recent articles</p>
                    </div>
                    <div className="all ">
                        <a className='allll font-medium text-sm pt-[12px] pb-[12px] pr-[24px] pl-[24px] border-2 border-solid rounded-xl  ' href="">View All</a>
                    </div>
                </div>

                <section className="name">
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogposts.map((post) => (
          <article
            key={post.id}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
          >
            <div className="relative">
              <img
                src={post.image}
                alt={post.title}
                className="h-40 w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
                {post.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                {post.date}
              </div>

              <h2 className="mt-3 text-lg font-semibold text-gray-900">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-gray-500">{post.description}</p>

              <a
                href={post.link}
                className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-indigo-600 hover:underline"
              >
                {post.linkText} <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>

                
            </div>            
        </section>
    </main>

    <footer className='wert'>
        <div className="mlp flex justify-between  pl-[50px]  pr-[50px] pt-[48px ] pb-[32px] gap-[32px] ">
            <div className="nji">
                <img src="./Link.svg" alt="" className="mnb mb-[16px]" />
                <p className="ppo font-normal text-sm text-[#6B7280] w-[399px]">Create, read, and inspire. Discover amazing stories written by talented creators from around the world.</p>
            </div>

            <div className="vhu">
                <h1 className="vcx font-semibold text-2xl mb-[16px]">Quick Links</h1>
                <p className="ppp font-normal text-sm text-[#6B7280]">Home</p>
                <p className="ppp font-normal text-sm text-[#6B7280]">Posts</p>
                <p className="ppp font-normal text-sm text-[#6B7280]">Login</p>
            </div>
            <div className="xft">
                <h1 className="zxc font-semibold text-2xl mb-[16px]">Connect</h1>
                <img src="Container.png" alt="" className="rasmmmm" />
            </div>
        </div>

        <div className="oxiri mb-[48px] pr-[50px] pl-[50px] ">
            <hr className='salom w-[1216px] text-[#E5E7EB] pb-[32px]'/>
            <p className="wertyuio flex text-center justify-center text-[#6B7280] font-normal text-sm">© 2025 Blogify. All rights reserved.</p>
        </div>
    </footer>
    </>
  )
}

export default Home