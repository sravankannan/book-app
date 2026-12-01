import { FaSearch } from "react-icons/fa";
import Header from '../Components/Header';
import { Link,  useNavigate } from 'react-router-dom';
import Footer from '../../Components/Footer';
import { useContext, useEffect, useState } from "react";
import { getHomeBookAPI } from "../../services/allApi"
import { SearchContext } from "../../ContextAPI/ContextShare";
import { toast, ToastContainer } from "react-toastify";

function Home() {
const navigate = useNavigate();
const [homeBooks, setHomeBooks] = useState([])
const {searchKey,setSearchKey}=useContext(SearchContext)

  const getHomeBooks = async () => {
    const result = await getHomeBookAPI()
    // console.log(result);
    if (result.status == 200) {
      setHomeBooks(result.data)
    }

  }

  useEffect(() => {
    getHomeBooks()
  }, [])

  // console.log(homeBooks);

  const handleSearch=()=>{
    if(!searchKey){
      toast.warning("Please input book title")
    }else if(!sessionStorage.getItem("token")){
      toast.info("Please Login")
      setTimeout(()=>{
        navigate('/login')
      },2000)
    }else if(searchKey && sessionStorage.getItem("token")){
      navigate('/books')
    }else{
      toast.error("something went wrong !!!")
    }
  }




  return (
    <>
      <Header />
      {/*hero section */}
      <div style={{ height: '600px' }} className='flex flex-col justify-center items-center bg-[url(/background.jpeg)] bg-cover bg-center text-white'>
        <div style={{ height: '600px', backgroundColor: 'rgba(0,0,0,0.3)' }} className='w-full flex flex-col justify-center items-center' >
          <h1 className='text-6xl font-bold'>Wonderful Gifts</h1>
          <p> Gift Your Family and Friends a Book</p>
          <div className='mt-9 flex items-center'>
            <input onChange={(e)=>setSearchKey(e.target.value)} placeholder='Search A Book' type='text' className='bg-white p-3 me-3  rounded-2xl w-100 text-black' />
            <FaSearch onClick={handleSearch} className=' text-black cursor-pointer' style={{ marginLeft: '-40px' }} />
          </div>
        </div>
      </div>
      {/* New Arrivals */}
      <section className='md:px-40 my-5 p-5 flex flex-col justify-center items-center'>
        <h1 className='text-3xl font-bold'>NEW ARRIVALS</h1>
        <h1 className='text-4xl font-bold'>Explore Our  Latest Collection</h1>
        <div className='md:grid grid-cols-4 w-full my-10 items-center rounded-2xl'>
          {/* Duplicate according to Book */}
          {homeBooks.length > 0 ?
            homeBooks.map(books => (
              <div key={books._id} className='shadow-2xl rounded p-3 m-4 md:my-0 flex flex-col items-center '>
                <img
                  width={'150px'}
                  height={'100px'}
                  src={books.imageURL}
                  alt="book"
                 
                />

                <div className='flex flex-col justify-center items-center mt-4'>
                  <h2 className='text-blue-700 font-bold text-xl'>
                    {books.author}
                  </h2>

                  <h3 className='text-sm font-bold text-center'>
                    {books.title}
                  </h3>

                  <p className='font-bold text-red-500'>
                    ${books.discountPrice}
                  </p>
                </div>
              </div>
            ))
            : <p>Loading...</p>
          }
        </div>
        <div className='text-center my-10'>
          <Link to={'/books'} className='bg-black rounded p-3 text-white '>Explore More...</Link>
        </div>
      </section>
      {/* Author */}
      <section className='md:grid grid-cols-2 items-center gap-10 p-5 md:px-40'>
        <div className='text-center'>
          <h2 className='text-xl font-bold '>FEATURED AUTHORS</h2>
          <h3 className='text-xl'>Captivates with every word</h3>
          <p className='my-5 text-justify'>Welcome to the Author Spotlight section of our bookstore website! This feature is designed to celebrate writers, showcase their creative journeys, and help readers discover the minds behind their favorite books.</p>
          <p className='text-justify'>Our Author Features include:</p>

          <p className='text-justify my-3'><span className='font-bold'>✨ Author Profiles : </span>
            Get to know each author through detailed profiles that highlight their biography, writing style, achievements, and personal inspirations. </p>

          <p className='text-justify my-3 '><span className='font-bold'>📖 Published Works : </span> Explore a curated list of books written by the author with quick access to book details, reviews, and purchase options. </p>

          <p className='text-justify my-3'><span className='font-bold'>🎤 Interviews & Insights : </span>  Exclusive interviews, behind-the-scenes stories, and writing tips that offer a deeper look into the author’s creative world. </p>
        </div>
        <div className='p-5 flex items-center justify-center'>
          <img src="https://images.squarespace-cdn.com/content/v1/64bfd6aa127fba0754a78d65/1690617601186-7MS4W32UWBXKFKZTCQ14/authorphotos5-1024x683.jpg" alt="author" />
        </div>
      </section>

      {/* TESTIMONALS */}
      <section className='md:px-40 my-5 p-5 flex flex-col justify-center items-center'>
        <h1 className='text-xl font-bold'>TESTIMONIALS</h1>
        <h1 className='text-xl my-2 '>See What Others Are Saying</h1>
        <div className='my-5 flex flex-col justify-center items-center'>
          <img width={'200px'} height={'200px'} style={{ borderRadius: '50%' }} src='https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg' alt='user' />
          <h3 className='my-3 font-bold'>Luthur King</h3>
          <p className='text-justify'>This bookstore has completely changed the way I discover new books. The recommendations are always spot-on, and the delivery is super fast. I love the clean interface and the huge collection! The user experience is amazing! Easy navigation, great deals, and beautifully organized categories. I appreciate how quickly customer support responds too.</p>
        </div>
      </section>
            {/* toaster */}
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <Footer />
    </>
  )
}

export default Home
