import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Navbar from "./components/navbar"
import logo from './assets/logo-dark.png'
import Home from './Home'
import Documentation from './Documentation'
import Started from './started'

const router =createBrowserRouter([{
    path: '/',
    element: <Home/>
  },
  {
    path:'/Documentation',
    element: <Documentation/>
  },
  {
    path:'/started',
    element: <Started/>
  }
])
  


function App(){

  return(
    <RouterProvider router={router}  />
  )
}
export default App









// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import logo from './assets/logo-dark.png'
// import startup from './assets/Startup_SVG.svg'
// import SEO from './assets/SEO_SVG.svg'
// import lenovo from './assets/lenovo.svg'
// import shopify from './assets/shopify.svg'
// import google from './assets/google.svg'
// import spotify from './assets/spotify.svg'
// import amazon from './assets/amazon.svg'
// import paypal from './assets/paypal.svg'
// import mobile from './assets/mobile_notification_SVG.svg'
// import Navbar from './components/navbar'
// import Info from './components/info'
// import Galerie from './components/galerie'
// import Title from './components/title'
// import { use } from 'react'
// import Article from './components/article'


// function App() {
//   const text = " it seems an only fragment in the original text remain in lorem inpsom text used to today  "
//   const [contGalerie, setcontGalerie] = useState([{ Logo: lenovo, text, nom: "-carl olivier" }, { Logo: shopify, text, nom: "-carl olivier" }, { Logo: spotify, text, nom: "-Barbara Clintoch" }])
//   // const [contentTitle,setcontTitle] =useState({text1,text2,text3})

//   return (
//     <>
//       <div className='w-full h-screen flex flex-col items-center'>
//         <Navbar logo={logo} />
//         <div className='flex justify-center items-center w-2/3 h-[800px] '>
//           <div className='w-1/2 flex flex-col'>
//             <p className='text-6xl'> Our Creativity is Your <b className='text-primary'>success</b></p>
//             <p className='text-base-300 text-shadow-2xs text-xl '>Launch your campaign and benefit from our expertise on designing and managing conversion centered bootstrap v5 html page.</p>
//             <div><button className='btn btn-primary m-8 '>Get Started</button><button className='btn border-1 border-primary text-primary m-8' >documentation</button></div>
//           </div>
//           <div className='w-1/3 h-[500px] '><img className='w-full  object-cover' src={startup} alt="" /></div>
//         </div>
//         <hr className='h-{5px} border-base-200px border-1 w-4/5' />
//         <div className='w-screen m-8 h-{40px} flex justify-center'>
//           <div className='w-2/4 flex justify-around '>
//             <img className='w-1/10 object-cover' src={lenovo} alt="" />
//             <img className='w-1/10 object-cover' src={paypal} alt="" />
//             <img className='w-1/10 object-cover' src={shopify} alt="" />
//             <img className='w-1/10 object-cover' src={spotify} alt="" />
//             <img className='w-1/10 object-cover' src={google} alt="" />
//             <img className='w-1/10 object-cover' src={amazon} alt="" />
//           </div>

//         </div>
//         <hr className='h-{5px} border-base-200px border-1 w-4/5' />
//       </div>
//       <div className='w-screen   flex flex-col justify-center items-center  bg-base-300 pt-50 pb-50'>
//         <div className='flex flex-col w-2/3 items-center justify-center '>
//           <div className='flex flex-col w-2/3 h-{300px} justify-center items-center m-2'>
//             <p className='text-4xl'>How It Work ?</p>
//             <p className='text-xl'>Start working with Landrick that can provide everything you need to generate awareness, drive traffic, connect.</p>
//           </div>
//           <div className='flex w-full h-{900px} m-7'>
//             <div className='w-1/2 h-full'><img className='w-full h-full object-center p-10' src={SEO} alt="" /></div>
//             <Info />
//           </div>
//         </div>
//         <div className='flex w-2/3  '>
//           <div className='flex w-full  m-7'>
//             <Info />
//             <div className='w-1/3 bg-white rounded-2xl pb-15 '>
//               <img className='w-2/3 h-1/2 m-10' src={mobile} alt="" />
//               <form className='flex flex-col items-center p-4 h-[400px] ' action="">
//                 <div className='w-full flex flex-col'>
//                   <label htmlFor="" className='label' ><b>name*</b></label>
//                   <input type='text' placeholder='name...' className='w-full input m-1' />
//                 </div>
//                 <div className='w-full flex flex-col'>
//                   <label htmlFor="" className='label' ><b>email*</b></label>
//                   <input type='email' placeholder='email...' className='w-full input m-1' />
//                 </div>
//                 <div className='w-full flex flex-col'>
//                   <label htmlFor="" className='label' ><b>Password*</b></label>
//                   <input type='password' placeholder='password' className='w-full input m-1' />
//                 </div>
//                 <button className='btn btn-primary w-full m-2'>Downlaod</button>
//               </form>
//             </div>
//           </div>

//         </div>
//       </div>
//       <div className='flex flex-col justify-center items-center w-full mt-20 mb-20'>
//         <div className='w-2/3 flex flex-col justify-center items-center h-{500px} '>
//           <div className='flex flex-col justify-center items-center w-full'>
//             <Title text1={"We believe in building each other and hence"} text2={"Work with some amazing partners"} text3={"Start working with Landrick that can provide everything you need to generate awareness, drive traffic, connect."} />
//             <div className='flex w-full justify-around mt-20 '>{contGalerie.map((contGaleri) => (<Galerie Galeries={contGaleri} />))}
//             </div>
//           </div>
//           <div className='flex mt-15'><div className='w-6 h-6 bg-primary rounded-2xl m-2'></div><div className='w-6 h-6 bg-primary rounded-2xl m-2'></div><div className='w-6 h-6 bg-primary rounded-2xl m-2'></div></div>
//         </div>
//       </div>
//       <div className='flex flex-col justify-center items-center w-full mt-20 mb-20'>
//         <div className='w-2/3 flex  justify-center items-center h-{500px} '>
//           <div className='w-1/2 flex flex-col justify-center'>
//             <p className='text-3xl  '>Our Comfortable Rates</p>
//             <p className='text-2 mt-8 pr-5'>Start working with Landrick that can provide everything you need to generate awareness, drive traffic, connect.</p>
//             <button className='btn btn-primary w-1/3 mt-8'>Buy Now</button>
//           </div>
//           <div className='w-1/2 h-{600px} flex justify-center items-center '>
//             <div className='w-full flex items-center'>
//               <div className='w-2/3 h-full text-base-300 border-2 shadow-inner-primary rounded-2xl pl-5  pb-10'>
//                 <p className='text-primary text-xl mt-8 '>STARTED</p>
//                 <p className='text-3xl mt-8 text-black'>30/mo</p>
//                 <ul className='mt-8'>
//                   <li>Full Access</li>
//                   <li>Source Files</li>
//                   <li>Free Appointments</li>
//                   <li>Enhanced Security</li>
//                 </ul>
//                 <button className='btn btn-primary mt-4'>Get Started</button>
//               </div>
//               <div className='w-2/3 h-2/3 bg-base-300 rounded-r-2xl pl-5 pb-2 '>
//                 <p className='text-primary text-xl mt-8 '>PROFESSIONAL</p>
//                 <p className='text-3xl mt-8'>50/mo</p>
//                 <ul className='mt-8'>
//                   <li>Full Access</li>
//                   <li>Source Files</li>
//                   <li>Free Appointments</li>
//                   <li>Enhanced Security</li>
//                 </ul>
//                 <button className='btn btn-primary mt-4'>Try it now</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className='bg-base-300 skew-y-175 w-full h-[900px] flex flex-col justify-center items-center '>
//         <div className='w-2/3 skew-y-5 flex flex-wrap '>
//           <Article titleArticle={"How our Landrick work ?"} bodyArticle ={"Due to its widespread use as filler text for layouts, non-readability is of great importance: human perception is tuned to recognize certain patterns and repetitions in texts."} />
//           <Article titleArticle={"How our Landrick work ?"} bodyArticle ={"Due to its widespread use as filler text for layouts, non-readability is of great importance: human perception is tuned to recognize certain patterns and repetitions in texts."} />
//           <Article titleArticle={"How our Landrick work ?"} bodyArticle ={"Due to its widespread use as filler text for layouts, non-readability is of great importance: human perception is tuned to recognize certain patterns and repetitions in texts."} />
//           <Article titleArticle={"How our Landrick work ?"} bodyArticle ={"Due to its widespread use as filler text for layouts, non-readability is of great importance: human perception is tuned to recognize certain patterns and repetitions in texts."} />
//         </div>
//         <div className='w-1/3 flex flex-col justify-center items-center skew-y-5'>
//            <Title text2={"Work with some amazing partners"} text3={"Start working with Landrick that can provide everything you need to generate awareness, drive traffic, connect."} />
//           <button className='btn btn-primary w-1/3 mt-10'>Contact Us</button>
//         </div>
//       </div>
//       <div className='bg-blue-950 w-full h-[500px]'></div>
//     </>
//   )
// }

// export default App
