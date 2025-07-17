import Footer from '@/components/landing/Footer';
import MovieSlide from '@/components/landing/MovieSlide';
import Header from '@/components/shared/Header';

export default function Home() {
  return (
    <div className='flex flex-col items-center min-h-screen bg-gradient-to-b from-[#11101A] via-[#08080D] to-black'>
      <Header />
      <div className='relative w-full h-screen'>
        <div className='h-full sticky top-0 left-0 flex flex-col items-center justify-center gap-6 bg-fixed'>
          <h1 className='text-center text-6xl leading-[150%] font-bold text-[#DDCCAA] montserrat-bold'>
            Find any quote in <br /> millions of movie lines
          </h1>
          <button className='leading-[150%] text-xl py-2.25 px-4 bg-[#E31221] rounded-sm'>
            Get started
          </button>
        </div>
        <MovieSlide
          image="url('/assets/landing-image1.png')"
          quote={
            <>
              “You have to leave something <br />
              behind to go forward”
            </>
          }
          movieName='Interstellar, 2014'
        />
        <MovieSlide
          image="url('/assets/landing-image2.png')"
          quote={
            <>
              I think we&apos;re just gonna have <br />
              to be secretly in love with earch other <br />
              and leave it that
            </>
          }
          movieName='The Royal Tenenbaums,2001 '
        />
        <MovieSlide
          image="url('/assets/landing-image3.png')"
          quote={
            <>
              “I see in your eyes the same <br />
              fear that would take the <br />
              heart of me....”
            </>
          }
          movieName='The Lord of the Rings, 2003'
        />
        <Footer />
      </div>
    </div>
  );
}
