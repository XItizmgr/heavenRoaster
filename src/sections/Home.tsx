function Home() {
  return (
    <section className="bg-main-bg">
      <div className="relative bg-milk w-screen h-dvh overflow-hidden">
        <img src="/images/hero.png" alt="" className="absolute bottom-0 left-1/2 -translate-x-1/2 scale-100 md:scale-150" />

        <div className="relative z-10 w-full h-full flex flex-col 2xl:justify-center items-center translate-y-10 2xl:pt-0 md:pt-32 pt-24">
          <div className="text-nowrap overflow-hidden">
            <h1 className="text-dark-brown 2xl:text-[8.5rem] md:text-[6.5rem] text-[3.3rem] font-bold uppercase leading-[9vw] tracking-[-.35vw] 2xl:mb-0 mb-5">Something Delicious</h1>
          </div>
          <div className="rotate-[-3deg] mb-8 border-[.5vw] border-milk">
            <div
              className="bg-mid-brown"
              style={{
                clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
              }}
            >
              <h1 className="text-nowrap overflow-hidden uppercase 2xl:text-[8.5rem] md:text-[6.5rem] text-[3.3rem] font-bold text-[#fce1cd] leading-[9vw] tracking-[-.35vw] 2xl:px-[1.2vw] px-3 2xl:pb-[1vw] pb-5 2xl:py-0 py-3">
                Sweetness + Tasty
              </h1>
            </div>
            <h2 className="font-paragraph text-dark-brown text-center md:max-w-lg max-w-sm px-5 md:text-lg leading-[115%] mt-3">
              Eat and drink the things you want to the fullest with Heaven Roaster. Delicious, sweet, tasty, creamy boba!
            </h2>
          </div>
          <button className="md:mt-16 mt-10 text-dark-brown bg-light-brown uppercase font-bold text-lg rounded-full md:p-5 p-3 md:px-16 px-10">Order Now</button>
        </div>
      </div>
    </section>
  );
}

export default Home;
