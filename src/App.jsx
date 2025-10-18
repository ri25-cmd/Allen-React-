import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';
import {BrowserRouter, Routes, Route, Link, useNavigate, Outlet} from "react-router-dom";
library.add(fas, fab);

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {  useState } from 'react';
import { useForm } from "react-hook-form"


function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Home/>}/>
        <Route path='/'>
        <Route 
          path="/neet" 
          element={<Neet coursesData={[
            {
              type: "Video Course",
              title: "NEET Crash Course 2025",
              description: "Comprehensive crash course for NEET 2025 aspirants.",
              details: ["Live classes", "Doubt solving sessions"],
              price: "₹12,999"
            },
            {
              type: "Recorded Course",
              title: "NEET Foundation Batch",
              description: "Best course for Class 11-12 NEET aspirants.",
              details: ["Full syllabus coverage", "Practice tests included"],
              price: "₹19,999"
            }
          ]} />}
        /> 
          <Route path="/jee" element={<Jee coursesData= {[
      {
        type: "LIVE",
        title: "JEE Leader Online Course",
        description: "Target 2026",
        price: "₹89,000",
        details: [
          "Live classes from ALLEN Kota's top faculty",
          "Up to 35 online tests",
          "24/7 doubt support, academic guidance & more"
        ],
        badge: "Up to 90% Scholarship"
      },
      {
        type: "RECORDED + TEST SERIES",
        title: "JEE Achiever Self-Study Plus Course",
        description: "Video lectures + Test Series",
        price: "₹10,000",
        details: [
          "2000+ high-quality recorded lectures covering full syllabus",
          "Digital study material incl. books, RACE & more",
          "22 (part + full) syllabus tests"
        ],
        badge: "20% Festive Discount"
      }
    ]}/>} />
          <Route path="/classes-6-10" element={<Class610  coursesData={ [
      {
        type: "RECORDED",
        title: "Olympiad Rank Booster + Study Material Course",
        description: "Recorded lectures to ace Olympiads",
        price: "₹12,711",
        details: [
          "Olympiad guidance videos & 100+ chapter tests",
          "Prep for 12 types of Olympiad mock tests"
        ]
      },
      {
        type: "RECORDED",
        title: "School Marks Booster + Study Material Course",
        description: "Recorded lectures to ace School exams",
        price: "₹11,016",
        details: [
          "75+ chapter tests & exam guidance videos",
          "15 (Full + Part) syllabus tests to prep for Boards"
        ]
      }
    ]}/>} />
        </Route>
        

        {/* Test Series */}
        <Route path="/neet/online-test-series" element={<NeetSeries />} />
        <Route path="/jee/online-test-series" element={<JeeSeries />} />
        <Route path="/jee-main/online-test-series" element={<JeeMainSeries />} />

        {/* Result */}
        <Route path="/neet/result-2025" element={<NeetResult />} />
        <Route path="/jee/results-2025" element={<JeeResult />} />
        <Route path="/classes-6-10/results" element={<Class610Result />} />
      </Routes>
      </BrowserRouter>
    </>
  );
}

function Neet ({coursesData}) {
  return(
    <>
    <Heading/>
    <div style={{height:600}}>
      <div style={{paddingTop:100,paddingBottom:50, alignItems:"center", textAlign:"center", backgroundColor:"#DAE4FF"}}>
        <h1>NEET Courses</h1>
     </div>
      <div style={{display:"flex", gap:"2rem",paddingTop:50,paddingBottom:50 , backgroundColor:"#eef2ffff", alignItems:"center", justifyContent:"center"}}>
        
      {coursesData.map((item, index) => (
        <div key={index} style={{
        height:290,
        width:330,
        backgroundColor:"white",
        borderRadius:20, 
        padding:10,
        display:"flex",
        flexDirection:"column",
        justifyContent:"flex-start",
        position: "relative",
        cursor:"pointer"
      }}>
        <p style={{
          padding:"4px 8px",
          fontWeight:700,
          backgroundColor:"black",
          display:"flex",
          alignItems:"center",
          justifyContent:"center",
          gap:5,
          marginLeft:20,
          marginTop:20,
          borderRadius:20,
          fontSize:12,
          width:"fit-content",
          color:"white",
          marginBottom:10
        }}><FontAwesomeIcon icon={['fas', 'video']} style={{color:"white"}} />{item.type}</p>
        <p style={{fontWeight:600, fontSize:16, marginLeft:20, marginBottom:4}}>{item.title}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:6}}>{item.description}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:3}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.description}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:3}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.details[0]}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:5}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.details[1]}</p>
        <div style={{fontWeight:600,fontSize:18, marginLeft:20, marginTop:5,marginBottom:0, position:"absolute", bottom:10, display:"flex", justifyContent:"center", alignItems:"center", gap:"1.5rem"}}>
          
          <div style={{display:"flex"}}>
            {item.price} 
            <p style={{fontSize:10, color:"#575555"}}> + taxes applicable</p>
          </div>
          <div style={{fontSize:16, color:"#526AFF", fontWeight:600, marginBottom:10}}>
            Know more <FontAwesomeIcon icon={['fas', 'greater-than']} style={{fontWeight:"bold", fontSize:12, marginLeft:1}}/>
          </div>
        </div>
        
      </div>
      )) }
    </div>
      <Outlet/>
    </div>
    <Footer/>
    </>
  )
}

function Jee({coursesData}) {
 
    return(
    <>
    <Heading/>
    <div style={{height:600}}>
      <div style={{paddingTop:100,paddingBottom:50, alignItems:"center", textAlign:"center", backgroundColor:"#DAE4FF"}}>
        <h1>JEE Courses</h1>
     </div>
      <div style={{display:"flex", gap:"2rem",paddingTop:50,paddingBottom:50 , backgroundColor:"#eef2ffff", alignItems:"center", justifyContent:"center"}}>
        
      {coursesData.map((item, index) => (
        <div key={index} style={{
        height:290,
        width:330,
        backgroundColor:"white",
        borderRadius:20, 
        padding:10,
        display:"flex",
        flexDirection:"column",
        justifyContent:"flex-start",
        position: "relative",
        cursor:"pointer"
      }}>
        <p style={{
          padding:"4px 8px",
          fontWeight:700,
          backgroundColor:"black",
          display:"flex",
          alignItems:"center",
          justifyContent:"center",
          gap:5,
          marginLeft:20,
          marginTop:20,
          borderRadius:20,
          fontSize:12,
          width:"fit-content",
          color:"white",
          marginBottom:10
        }}><FontAwesomeIcon icon={['fas', 'video']} style={{color:"white"}} />{item.type}</p>
        <p style={{fontWeight:600, fontSize:16, marginLeft:20, marginBottom:4}}>{item.title}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:6}}>{item.description}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:3}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.description}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:3}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.details[0]}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:5}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.details[1]}</p>
        <div style={{fontWeight:600,fontSize:18, marginLeft:20, marginTop:5,marginBottom:0, position:"absolute", bottom:10, display:"flex", justifyContent:"center", alignItems:"center", gap:"1.5rem"}}>
          
          <div style={{display:"flex"}}>
            {item.price} 
            <p style={{fontSize:10, color:"#575555"}}> + taxes applicable</p>
          </div>
          <div style={{fontSize:16, color:"#526AFF", fontWeight:600, marginBottom:10}}>
            Know more <FontAwesomeIcon icon={['fas', 'greater-than']} style={{fontWeight:"bold", fontSize:12, marginLeft:1}}/>
          </div>
        </div>
        
      </div>
      )) }
    </div>
      <Outlet/>
    </div>
    <Footer/>
    </>
  )
}

function Class610({coursesData}) {
    return(
    <>
    <Heading/>
    <div style={{height:600}}>
      <div style={{paddingTop:100,paddingBottom:50, alignItems:"center", textAlign:"center", backgroundColor:"#DAE4FF"}}>
        <h1>6th to 10th Courses</h1>
     </div>
      <div style={{display:"flex", gap:"2rem",paddingTop:50,paddingBottom:50 , backgroundColor:"#eef2ffff", alignItems:"center", justifyContent:"center"}}>
        
      {coursesData.map((item, index) => (
        <div key={index} style={{
        height:290,
        width:330,
        backgroundColor:"white",
        borderRadius:20, 
        padding:10,
        display:"flex",
        flexDirection:"column",
        justifyContent:"flex-start",
        position: "relative",
        cursor:"pointer"
      }}>
        <p style={{
          padding:"4px 8px",
          fontWeight:700,
          backgroundColor:"black",
          display:"flex",
          alignItems:"center",
          justifyContent:"center",
          gap:5,
          marginLeft:20,
          marginTop:20,
          borderRadius:20,
          fontSize:12,
          width:"fit-content",
          color:"white",
          marginBottom:10
        }}><FontAwesomeIcon icon={['fas', 'video']} style={{color:"white"}} />{item.type}</p>
        <p style={{fontWeight:600, fontSize:16, marginLeft:20, marginBottom:4}}>{item.title}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:6}}>{item.description}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:3}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.description}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:3}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.details[0]}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:5}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.details[1]}</p>
        <div style={{fontWeight:600,fontSize:18, marginLeft:20, marginTop:5,marginBottom:0, position:"absolute", bottom:10, display:"flex", justifyContent:"center", alignItems:"center", gap:"1.5rem"}}>
          
          <div style={{display:"flex"}}>
            {item.price} 
            <p style={{fontSize:10, color:"#575555"}}> + taxes applicable</p>
          </div>
          <div style={{fontSize:16, color:"#526AFF", fontWeight:600, marginBottom:10}}>
            Know more <FontAwesomeIcon icon={['fas', 'greater-than']} style={{fontWeight:"bold", fontSize:12, marginLeft:1}}/>
          </div>
        </div>
        
      </div>
      )) }
    </div>
      <Outlet/>
    </div>
    <Footer/>
    </>
  )
}

function NeetSeries() {
   return (
    <>
    <Heading/>
    <div style={{height:600, padding:100, display:"flex", justifyContent:"center", alignItems:"center", backgroundColor:"#EBF0FF"}}>
      <div style={{marginTop:50}}>
        <div style={{width:500, backgroundColor:"white", padding:"20px 40px", borderRadius:10}}>
          <p style={{fontSize:32, fontWeight:600, marginBottom:0}}>NEET Self-Study Courses &</p>
          <p style={{fontSize:32, fontWeight:600, marginTop:0}}>Online Test Series</p>
          <p>Get end-to-end NEET preparation with high-quality video lectures, digital study material & extensive practice that boosts your speed and accuracy.</p>
          <p>Gain the extra edge with a full-year test series that includes part and full syllabus tests just like the real NEET exam.</p>
          <p>Designed by top ALLEN Kota experts, based on the latest exam pattern.</p>

          <div style={{display:"flex", justifyContent:"center", alignItems:"center", gap:"1rem", marginTop:30}}>
            <button style={{padding:"5px 20px", width:200, borderRadius:20, border:"2px solid blue", backgroundColor:"white", fontWeight:600}}>Download App</button>
            <button style={{padding:"5px 20px", width:200, borderRadius:20, backgroundColor:"blue", color:"white", border:"none", fontWeight:600}}>Talk to us</button>
          </div>
        </div>
      </div>
      <Outlet/>
    </div>
    <Footer/>
    </>
  );
}

function JeeSeries() {
   return (
    <>
    <Heading/>
    <div style={{height:600, padding:100, display:"flex", justifyContent:"center", alignItems:"center", backgroundColor:"#EBF0FF"}}>
      <div style={{marginTop:50}}>
        <div style={{width:500, backgroundColor:"white", padding:"20px 40px", borderRadius:10}}>
          <p style={{fontSize:32, fontWeight:600, marginBottom:0}}>JEE(Mains + Adv) Self-Study Courses &</p>
          <p style={{fontSize:32, fontWeight:600, marginTop:0}}>Online Test Series</p>
          <p>Get end-to-end NEET preparation with high-quality video lectures, digital study material & extensive practice that boosts your speed and accuracy.</p>
          <p>Gain the extra edge with a full-year test series that includes part and full syllabus tests just like the real NEET exam.</p>
          <p>Designed by top ALLEN Kota experts, based on the latest exam pattern.</p>

          <div style={{display:"flex", justifyContent:"center", alignItems:"center", gap:"1rem", marginTop:30}}>
            <button style={{padding:"5px 20px", width:200, borderRadius:20, border:"2px solid blue", backgroundColor:"white", fontWeight:600}}>Download App</button>
            <button style={{padding:"5px 20px", width:200, borderRadius:20, backgroundColor:"blue", color:"white", border:"none", fontWeight:600}}>Talk to us</button>
          </div>
        </div>
      </div>
      <Outlet/>
    </div>
    <Footer/>
    </>
  );

}

function JeeMainSeries() {
  return (
    <>
    <Heading/>
    <div style={{height:600, padding:100, display:"flex", justifyContent:"center", alignItems:"center", backgroundColor:"#EBF0FF"}}>
      <div style={{marginTop:50}}>
        <div style={{width:500, backgroundColor:"white", padding:"20px 40px", borderRadius:10}}>
          <p style={{fontSize:32, fontWeight:600, marginBottom:0}}>JEE mains Self-Study Courses &</p>
          <p style={{fontSize:32, fontWeight:600, marginTop:0}}>Online Test Series</p>
          <p>Get end-to-end NEET preparation with high-quality video lectures, digital study material & extensive practice that boosts your speed and accuracy.</p>
          <p>Gain the extra edge with a full-year test series that includes part and full syllabus tests just like the real NEET exam.</p>
          <p>Designed by top ALLEN Kota experts, based on the latest exam pattern.</p>

          <div style={{display:"flex", justifyContent:"center", alignItems:"center", gap:"1rem", marginTop:30}}>
            <button style={{padding:"5px 20px", width:200, borderRadius:20, border:"2px solid blue", backgroundColor:"white", fontWeight:600}}>Download App</button>
            <button style={{padding:"5px 20px", width:200, borderRadius:20, backgroundColor:"blue", color:"white", border:"none", fontWeight:600}}>Talk to us</button>
          </div>
        </div>
      </div>
      <Outlet/>
    </div>
    <Footer/>
    </>
  );
}

function NeetResult() {
 return (
    <>
    <Heading/>
    <div style={{height:650}}>
      <div style={{ height: 650, backgroundColor: "#d0defcff", paddingTop: "90px", textAlign: "center" }}>
        <h1 style={{ color: "black", marginBottom:25, fontWeight:700 }}>NEET Results</h1>

        <div style={{height:400, width:900, backgroundColor:"white", margin:"0 auto", borderRadius:20, display:"flex", justifyContent:"center", alignItems:"center", border:"none"}}>
          <img style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius:20, boxShadow:" rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;" }} src='/Screenshot 2025-10-17 224955.png'></img>
        </div>
        <p style={{fontSize:24, marginTop:25,}}>Meet Our Champions</p>
      </div>
      
      <Outlet/>
    </div>
    <Footer/>
    </>
  );
}

function JeeResult() {
  return (
    <>
    <Heading/>
    <div style={{height:600}}>
      <div style={{ height: 600, backgroundColor: "#d0defcff", paddingTop: "110px", textAlign: "center" }}>
        <h1 style={{ color: "black", marginBottom:25, fontWeight:700 }}>JEE Results</h1>

        <div style={{height:280, width:900, backgroundColor:"white", margin:"0 auto", borderRadius:20, display:"flex", justifyContent:"center", alignItems:"center", border:"none"}}>
          <img style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius:20, boxShadow:" rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;" }} src='/Screenshot 2025-10-17 194154.png'></img>
        </div>
        <p style={{fontSize:24, marginTop:25,}}>Meet Our Champions</p>
      </div>
      
      <Outlet/>
    </div>
    <Footer/>
    </>
  );
}

function Class610Result() {
  return (
    <>
    <Heading/>
    <div style={{height:650}}>
      <div style={{ height: 650, backgroundColor: "#d0defcff", paddingTop: "90px", textAlign: "center" }}>
        <h1 style={{ color: "black", marginBottom:25, fontWeight:700 }}>10th Results</h1>

        <div style={{height:400, width:900, backgroundColor:"white", margin:"0 auto", borderRadius:20, display:"flex", justifyContent:"center", alignItems:"center", border:"none"}}>
          <img style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius:20, boxShadow:" rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;" }} src='/Screenshot 2025-10-17 225546.png'></img>
        </div>
        <p style={{fontSize:24, marginTop:25,}}>Meet Our Champions</p>
      </div>
      
      <Outlet/>
    </div>
    <Footer/>
    </>
  );
}


function Home () {
  return(
    <>
     <Heading />
      <IndividualIntervalsExample/>
      <Rightcourse/>
      <Coursedisplay/>
      <Enquiryform/>
      <Footer/>
    </>
  )
}

function IndividualIntervalsExample() {
  const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  autoplay: true,
  autoplaySpeed: 2000,
  slidesToShow: 1,
  slidesToScroll: 1,
  swipe: true,
  draggable: true,
  touchMove: true,
  arrows: false,
 };


  return (
   <>
   <style>{`
      .slick-dots {
        bottom: -40px !important;
      }
      .slick-dots li button:before {
        font-size: 14px !important;
        color: grey !important;
        opacity: 0.5;
      }
      .slick-dots li.slick-active button:before {
        color: black !important;
        opacity: 1;
      }
    `}</style>


   <div style={{
    height:550,
    backgroundColor:"#EEF2FF",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    paddingTop:60
    
   }}>
      <div style={{
        width: "1000px", // fixed width you want
        margin: "0 auto", // center horizontally
        borderRadius:20,
        cursor:"pointer"
      }}>
        <Slider {...settings}>
        <ExampleCarouselImage src={"Screenshot 2025-10-13 142705.png"} />
        <ExampleCarouselImage src={"Screenshot 2025-10-13 142735.png"} />
        <ExampleCarouselImage src={"Screenshot 2025-10-13 143021.png"} />
        <ExampleCarouselImage src={"Screenshot 2025-10-13 143045.png"} />
        <ExampleCarouselImage src={"Screenshot 2025-10-13 143202.png"} />
        
        </Slider>

      </div>
   </div>
   </>

    
  );
}

function ExampleCarouselImage({ text, src }) {
  return (
    <>
    <div style={{
      justifyContent:"center", 
      alignItems:"center",
      display:"flex"
      
      }}>
      <img
      style={{
        height:320,
        backgroundColor:"pink",
        borderRadius:20,
        
      }}
      className="d-block w-100"
      src={src}
      alt={text}
    />
    </div>
    </>
  );
}



function Heading() {
  const [isHovered, setIsHovered] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ left: 0, top: 0 });

  const getUnderline = (itemname, color) => ({
    borderBottom: isHovered === itemname ? `3px solid ${color}` : "2px solid transparent",
    transition: "border-color 0.3s ease",
    paddingBottom: "2px",
  });

  const mouseMove = (itemname) => ({
    onMouseEnter: () => setIsHovered(itemname),
    onMouseLeave: () => setIsHovered(null)
  });

  const nevigate = useNavigate();
  const redirectToHomePage = () =>{
    nevigate("/")
  }
  const downData = {
    Courses:[{
      list:[
        {name:"NEET", path:"/neet"}, 
        {name:"JEE", path:"/jee"}, 
        {name:"Class 6th-10th", path:"/classes-6-10"}
      ]
    }],
    TestSeries:[{ 
      list: [
        {name:"NEET", path:"/neet/online-test-series"}, 
        {name:"JEE (Mains + Advanced)", path:"/jee/online-test-series"}, 
        {name:"JEE", path:"/jee-main/online-test-series"}
      ] 
    }],
    Result: [{ 
      list: [
        {name:"NEET", path:"/neet/result-2025"}, 
        {name:"JEE", path:"/jee/results-2025"}, 
        {name:"Class 6th-10th", path:"/classes-6-10/results"}

      ] 
    }],
  };

  return (
    // 👇 parent hover container
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Header Section */}
      <div
        style={{
          display: "flex",
          gap: "29rem",
          position: "fixed",
          top: "-1px",
          backgroundColor: "white",
          zIndex: 10,
          width:"100%"
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "2rem",
            justifyContent: "center",
            alignItems: "center",
            paddingLeft: 20,
            paddingTop: 12,
            backgroundColor:"white"
          }}
        >
          <p style={{ fontFamily: "Luckiest Guy, cursive", fontWeight: 600, fontSize: 30, color: "rgb(0, 91, 170)", cursor: "pointer" }} onClick={redirectToHomePage}>ALLEN</p>

          {/* Menu items */}
          {["Courses", "TestSeries", "Classroom", "Result", "Study Materials", "Scholarship", "ALLEN E-store", "More"].map((item) => (
            <p
              key={item}
              style={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: 14,
                fontWeight: 600,
                color: "rgba(40, 40, 46, 1)",
                cursor: "pointer",
                ...getUnderline(item, "blue"),
                
              }}
              {...mouseMove(item)}
              onMouseEnter={(e) => {
                setSelectedItem(item);
                setOpen(true);
                const rect = e.target.getBoundingClientRect();
                setDropdownPos({
                  left: rect.left + window.scrollX,
                  top: rect.bottom + window.scrollY
                });

              }}
              
            >
              {item}
            </p>
          ))}
        </div>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", alignItems: "center", backgroundColor:"white" }}>
          <FontAwesomeIcon
            icon={faPhone}
            style={{
              color: "white",
              fontSize: "18px",
              width: 15,
              height: 15,
              backgroundColor: "rgba(48, 117, 255, 1)",
              padding: 10,
              borderRadius: 50,
              alignItems: "center",
              cursor: "pointer",
            }}
          />
          <button
            style={{
              padding: 10,
              borderRadius: 20,
              width: 60,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "white",
              border: "2px solid rgba(38, 78, 255, 1)",
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            Login
          </button>
        </div>
      </div>

      {open && selectedItem && downData[selectedItem] ? (
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <Customdropdown downdata={downData[selectedItem][0]} dropdownPos={dropdownPos} />
        </div>
      ) : null}
    </div>
  );
}


const Customdropdown = ({downdata, dropdownPos}) => {
  return (
    <div style={{
      width: 200,
      backgroundColor: "white",
      borderRadius: 10,
      position: "absolute",
      left: dropdownPos.left,
      zIndex: 999,
      top: dropdownPos.top,
      padding: 10,
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
    }}>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {downdata.list.map((item, index) => (
        <li key={index} style={{ listStyle: "none" }}>
          <Link
            to={item.path}
            style={{
              display: "block",
              padding: "8px 12px",
              fontFamily: "Plus Jakarta Sans",
              fontSize: 14,
              fontWeight: 500,
              color: "#333",
              textDecoration: "none",
              borderRadius: 6,
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#EEF2FF")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
          >
            {item.name}
          </Link>
        </li>
       ))}

      </ul>
    </div>
  );
};



const Rightcourse = () =>{
  return(
    <>
      <div style={{display:"flex", flexDirection:"column", margin:40, alignItems:"center", justifyContent:"center"}}>
         <div style={{
            width: "1020px", // 👈 makes it span full width
            display: "flex",
            
            justifyContent: "flex-start", // 👈 aligns content to start
            alignItems:"center",
            height:40
          }}>
            <p style={{
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 700,
              fontSize: "25px",
            }}>
              Pick the right course for you
            </p>
          </div>

        <div style={{display:"flex", gap:"2.5rem", margin:20}}>
          <div style={{width:320, height:250, backgroundColor:"#EEF2FF", borderRadius:20, cursor:"pointer"}}>
            <p style={{
              fontFamily: "Plus Jakarta Sans",
              padding:"20px",
              fontWeight: 700,
              fontSize: "20px",
              color:"#2b2c2bff",
              zIndex:1
            }}>NEET Courses</p>
            <img src='medical-result.png' style={{
              position:"relative",
              zIndex:2,
              height:150,
              width:150,
              left:170,
              bottom:-25
            }}></img>
            <p style={{
              fontFamily: "Plus Jakarta Sans",
              paddingLeft:40,
              fontWeight: 700,
              fontSize: "16px",
              color:"#3d6bf5ff",
              position:"relative",
              zIndex:2,
              bottom:30,
            }}>View Courses
              <FontAwesomeIcon icon={['fas', 'greater-than']} style={{fontWeight:700, fontSize:12, marginLeft:5}}/>
            </p>
          </div>

          <div style={{width:320, height:250, backgroundColor:"#EEF2FF", borderRadius:20, cursor:"pointer"}}>
            <p style={{
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 700,
              fontSize: "20px",
              color:"#2b2c2bff",
              padding:"20px"
            }}>JEE Courses</p>
            <img src='maths.png' style={{
              position:"relative",
              zIndex:2,
              height:150,
              width:150,
              left:170,
              bottom:-25
            }}></img>
            <p style={{
              fontFamily: "Plus Jakarta Sans",
              paddingLeft:40,
              position:"relative",
              zIndex:2,
              bottom:30,
              fontWeight: 700,
              fontSize: "16px",
              color:"#3d6bf5ff",
            }}>View Courses
              <FontAwesomeIcon icon={['fas', 'greater-than']} style={{fontWeight:700, fontSize:12, marginLeft:5}}/>
            </p>
          </div>

          <div style={{width:320, height:250, backgroundColor:"#EEF2FF", borderRadius:20, cursor:"pointer"}}>
            <p style={{
              fontFamily: "Plus Jakarta Sans",
              padding:"20px",
              fontWeight: 700,
              fontSize: "20px",
              color:"#2b2c2bff"
            }}>Courses for class 6-10</p>
            <img src='book.png' style={{
              position:"relative",
              zIndex:2,
              height:120,
              width:120,
              left:190,
              bottom:-40
            }}></img>
            <img src='rocket-ship.png' style={{
              position:"relative",
              zIndex:3,
              height:90,
              width:90,
              left:80,
              bottom:10
            }}></img>
            <p style={{
              fontFamily: "Plus Jakarta Sans",
              paddingLeft:40,
              fontWeight: 700,
              fontSize: "16px",
              color:"#3d6bf5ff"
            }}>View Courses
              <FontAwesomeIcon icon={['fas', 'greater-than']} style={{fontWeight:700, fontSize:12, marginLeft:5}}/>
            </p>
          </div>
        </div>

      </div>
    </>
  )
}

const Coursedisplay = () => {
  const [course, setCourse] = useState("NEET");
  
    const coursesData = {
    NEET: [
      {
        type: "LIVE",
        title: "Achiever Online Course",
        description: "Focuses on advanced concepts",
        price: "₹68,500",
        details: [
          "Interactive LIVE classes with personalised attention",
          "200+ hrs of LIVE revision & doubt classes",
          "ALLEN App Advantage + Tests with national benchmarking"
        ],
        badge: "Batch Starts 2nd Sep"
      },
      {
        type: "RECORDED + TEST SERIES",
        title: "Achiever Self-Study Plus Course",
        description: "Video lectures + Test Series",
        price: "₹8,800",
        details: [
          "1250+ high-quality recorded lectures covering full syllabus",
          "Digital study material incl. books, RACE & more",
          "22 (part + full) syllabus tests"
        ],
        badge: "New Launch"
      }
    ],
    JEE: [
      {
        type: "LIVE",
        title: "JEE Leader Online Course",
        description: "Target 2026",
        price: "₹89,000",
        details: [
          "Live classes from ALLEN Kota's top faculty",
          "Up to 35 online tests",
          "24/7 doubt support, academic guidance & more"
        ],
        badge: "Up to 90% Scholarship"
      },
      {
        type: "RECORDED + TEST SERIES",
        title: "JEE Achiever Self-Study Plus Course",
        description: "Video lectures + Test Series",
        price: "₹10,000",
        details: [
          "2000+ high-quality recorded lectures covering full syllabus",
          "Digital study material incl. books, RACE & more",
          "22 (part + full) syllabus tests"
        ],
        badge: "20% Festive Discount"
      }
    ],
    "Class 6-10": [
      {
        type: "RECORDED",
        title: "Olympiad Rank Booster + Study Material Course",
        description: "Recorded lectures to ace Olympiads",
        price: "₹12,711",
        details: [
          "Olympiad guidance videos & 100+ chapter tests",
          "Prep for 12 types of Olympiad mock tests"
        ]
      },
      {
        type: "RECORDED",
        title: "School Marks Booster + Study Material Course",
        description: "Recorded lectures to ace School exams",
        price: "₹11,016",
        details: [
          "75+ chapter tests & exam guidance videos",
          "15 (Full + Part) syllabus tests to prep for Boards"
        ]
      }
    ]
  };



  return(
    <>
     <div style={{
      backgroundColor:"#f2f4fcff",
      display:"flex",
      flexDirection:"column",
      justifyContent:"center",
      alignItems:"center",
      borderBottom:"1px solid #dcd9d9ff"
     }}>
       <p style={{
       
        width:1020,
        fontSize:22,
        fontWeight:700,
        padding:8,
        margin:0,
        marginTop:8
       }}>Trending Courses</p>


       <div style={{
        display:"flex",
        gap:"1rem",
        padding:8,
        width:1020,
        marginBottom:8
       }}>
        <button style={{
         padding:6,
          paddingLeft:10,
          paddingRight:10,
         fontSize:12,
         fontFamily: "Plus Jakarta Sans",
         fontWeight:600,
         color: "#4E4E4E",
         borderRadius:10,
         backgroundColor: course == "NEET" ? "#d9edffff" : "#f2f4fcff",
          border:course == "NEET" ? "1px solid #207ad3ff" : "1px solid #4E4E4E"
        }}  onClick={() => {
          setCourse("NEET")
        }}>NEET</button>

        <button style={{
          padding:6,
          paddingLeft:10,
          paddingRight:10,
          fontSize:12,
          fontFamily: "Plus Jakarta Sans",
          fontWeight:600,
          color: "#4E4E4E",
          borderRadius:10,
          backgroundColor: course == "JEE" ? "#d9edffff" : "#f2f4fcff",
          border:course == "JEE" ? "1px solid #2077ceff" : "1px solid #4E4E4E"
        }} onClick={() => {
          setCourse("JEE")
        }}>JEE</button>

        <button style={{
          padding:6,
          paddingLeft:10,
          paddingRight:10,
          fontSize:12,
          fontFamily: "Plus Jakarta Sans",
          fontWeight:600,
          color: "#4E4E4E",
          borderRadius:10,
          backgroundColor: course == "Class 6-10" ? "#d9edffff" : "#f2f4fcff",
          border:course == "Class 6-10" ? "1px solid #2075cbff" : "1px solid #4E4E4E"
        }} onClick={() => {
          setCourse("Class 6-10")
        }}>Class 6-10</button>
       </div>
     </div>
     <Coursecard coursesData={coursesData[course]}/>
   
    </>
  )
}

const Coursecard = ({coursesData}) => {

  return(
    <>
    <div style={{display:"flex", gap:"2rem",paddingTop:50,paddingBottom:50 ,paddingLeft:250, backgroundColor:"#eef2ffff"}}>
      {coursesData.map((item, index) => (
        <div key={index} style={{
        height:290,
        width:330,
        backgroundColor:"white",
        borderRadius:20, 
        padding:10,
        display:"flex",
        flexDirection:"column",
        justifyContent:"flex-start",
        position: "relative",
        cursor:"pointer"
      }}>
        <p style={{
          padding:"4px 8px",
          fontWeight:700,
          backgroundColor:"black",
          display:"flex",
          alignItems:"center",
          justifyContent:"center",
          gap:5,
          marginLeft:20,
          marginTop:20,
          borderRadius:20,
          fontSize:12,
          width:"fit-content",
          color:"white",
          marginBottom:10
        }}><FontAwesomeIcon icon={['fas', 'video']} style={{color:"white"}} />{item.type}</p>
        <p style={{fontWeight:600, fontSize:16, marginLeft:20, marginBottom:4}}>{item.title}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:6}}>{item.description}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:3}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.description}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:3}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.details[0]}</p>
        <p style={{ color:"#474747ff",fontSize:14, marginLeft:20, marginBottom:5}}><FontAwesomeIcon icon={faCheck} style={{fontSize:12}}/>  {item.details[1]}</p>
        <div style={{fontWeight:600,fontSize:18, marginLeft:20, marginTop:5,marginBottom:0, position:"absolute", bottom:10, display:"flex", justifyContent:"center", alignItems:"center", gap:"1.5rem"}}>
          
          <div style={{display:"flex"}}>
            {item.price} 
            <p style={{fontSize:10, color:"#575555"}}> + taxes applicable</p>
          </div>
          <div style={{fontSize:16, color:"#526AFF", fontWeight:600, marginBottom:10}}>
            Know more <FontAwesomeIcon icon={['fas', 'greater-than']} style={{fontWeight:"bold", fontSize:12, marginLeft:1}}/>
          </div>
        </div>
        
      </div>
      )) }
    </div>
    <div style={{display:"flex", justifyContent:"center", alignItems:"center", backgroundColor: "rgba(233, 238, 254, 1)"}}>
      <button style={{
        padding:"8px 16px",
        borderRadius:20,
        color:"white",
        border:"none",
        backgroundColor:"#1d63ccff",
        fontWeight:700,
        fontSize:14,
        marginBottom:40
      }}>View All Courses</button>
    </div>
    </>
  )
}

const Enquiryform =() => {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onsubmit (data){
    await new Promise((resolve) => setTimeout(resolve, 5000))
    console.log(data)
  }

  return(
    <>
      <div style={{backgroundColor:"#ECF1FF", display:"flex", justifyContent:"center", alignItems:"center",padding:20, gap:"5rem"}}>
        <div>
          <img src='—Pngtree—online education cartoon with student_21295929.png' style={{width:300, height:300}}></img>
        </div>
        <div style={{height:380, width:650, backgroundColor:"#ECF1FF", padding:10, boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.1)", borderRadius:10}}>
          <p style={{
            fontSize:22,
            fontWeight:600,
            
          }}>Request a Callback</p>
          <div>
            <form onSubmit={handleSubmit(onsubmit)}>
              <div style={{display:"flex", gap:"1rem", marginBottom:10}}>
                <div style={{display:"flex", flexDirection:"column"}}>
                  <label>First Name:</label>
                  <input 
                  className={errors.firstname? 'input-error' : ""}
                    {...register("firstname", {
                    required:true, 
                    minLength:{value:3, message:"min length atleast 3"}
                  })} placeholder='Ex: Riddhi' 
                   style={{padding:8, width:300, borderRadius:10, border:"2px solid #9f9f9fff", marginTop:4}}
                  ></input>
                  {errors.firstname && <p>{errors.firstname.message}</p>}
                </div>

                <div style={{display:"flex", flexDirection:"column"}}>
                  <label>Last Name:</label>
                  <input {...register("lastname", {
                    required:true, 
                    minLength:{value:3, message:"min length atleast 3"}
                    })} placeholder='Ex: Tiwari'
                    style={{padding:8, width:300, borderRadius:10,marginTop:4,  border:"2px solid #9e9e9eff"}}
                  ></input>
                  {errors.lastname && <p>{errors.lastname.message}</p>}
                </div>

              </div>

              <div style={{display:"flex", gap:"1rem", marginBottom:10}}>
                <div style={{display:"flex", flexDirection:"column"}}>
                  <label>Class:</label>
                  <select {...register("class")} style={{ padding: "10px 40px 10px 10px", width:300, borderRadius:10, marginTop:5,  border:"2px solid #9f9e9eff"}}>
                    <option value={6}>6th</option>
                    <option value={7}>7th</option>
                    <option value={8}>8th</option>
                    <option value={9}>9th</option>
                    <option value={10}>10th</option>
                    <option value={11}>11th</option>
                    <option value={12}>12th</option>
                  </select>
                </div>

                <div style={{display:"flex", flexDirection:"column"}}>
                  <label>Goals:</label>
                  <select {...register("goals")} style={{ padding: "10px 40px 10px 10px", width:300, borderRadius:10,  border:"2px solid #9e9d9dff", marginTop:5}}>
                    <option value={"NEET"}>NEET</option>
                    <option value={"JEE"}>JEE</option>
                    <option value={"Olympiads"}>Olympiads</option>
                  </select>
                </div>
              </div>

              <div style={{display:"flex", gap:"1rem"}}>
                <div style={{display:"flex", flexDirection:"column"}}>
                  <label>Preferred Courses:</label>
                  <select {...register("preferredCourse")} style={{ padding: "10px 40px 10px 10px", width:300, borderRadius:10, marginTop:5,  border:"2px solid #9f9f9fff"}}>
                    <option value={"Online Courses"}>Online Courses</option>
                    <option value={"Classroom Courses"}>Classroom Courses</option>
                    <option value={"Online Test Series"}>Online Test Series</option>
                  </select>
                </div>

                <div style={{display:"flex", flexDirection:"column"}}>
                  <label>State:</label>
                 <input {...register("state")} style={{ padding: "10px 40px 10px 10px", width:300, borderRadius:10, marginTop:5,  border:"2px solid #9e9c9cff"}}></input>
                </div>
              </div>

              <div style={{display:"flex", alignItems:"center", justifyContent:"center"}}> 
                <input type="submit"  
                disabled={isSubmitting} 
                value={isSubmitting? "Submitting": "Submit"}
                style={{ padding: "10px 20px", width:200, borderRadius:20, marginTop:20,  border:"none", color:"white", backgroundColor:"#274ad7ff", fontWeight:600, fontSize:14}}
              />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

const Footer = () => {
  return(
    <>
     <div style={{height:500, backgroundColor:"#ECF1FF", padding:40, display:"flex", justifyContent:"center", gap:"3rem", borderBottom:"1px solid #e2e0e0ff"}}>
        <div style={{ display:"flex", flexDirection:"column",width:170, }}>

          <p style={{fontWeight:700, fontSize:14}}>About</p>
          <p > About us</p>
          <p> Blog</p>
          <p>News</p>
          <p>MyExam EduBlogs</p>
          <p>Privacy policy</p>
          <p>Public notice</p>
          <p>Careers</p>
          <p>Dhoni Inspires NEET Aspirants</p>
          <p>Dhoni Inspires JEE Aspirants</p>
            
        </div>
        <div style={{display:"flex", flexDirection:"column",width:170}}>
  
          <p style={{fontWeight:700, fontSize:14,}}>Help & Support</p>
          <p>Refund policy</p>
          <p>Transfer policy</p>
          <p>Terms & Conditions</p>
          <p>Contact us</p>

        </div>
        <div style={{display:"flex", flexDirection:"column",width:170}}>
         
          <p style={{fontWeight:700, fontSize:14, display:"flex", flexDirection:"column"}}>Popular goals</p>
          <p>NEET Coaching</p>
          <p>JEE Coaching</p>
          <p>6th to 10th</p>

        </div>
        <div style={{display:"flex", flexDirection:"column",width:170}}>
          
          <p style={{fontWeight:700, fontSize:14, display:"flex", flexDirection:"column"}}>Courses</p>
          <p>Online Courses</p>
          <p>Distance Learning</p>
          <p>Online Test Series</p>
          <p>International Olympiads Online Course</p>
          <p>NEET Test Series</p>
          <p>JEE Test Series</p>
          <p>JEE Main Test Series</p>

        </div>
        <div style={{display:"flex", flexDirection:"column",width:170}}>
          
          <p style={{fontWeight:700, fontSize:14, display:"flex", flexDirection:"column"}}>Centers</p>
          <p>Kota</p>
          <p>Bangalore</p>
          <p>Indore</p>
          <p>Delhi</p>
          <p>More centres</p>

        </div>
     </div>
     <div style={{ backgroundColor:"#ECF1FF", padding:20, display:"flex", alignItems:"center", justifyContent:"center", gap:"40rem"}}>
      
      <div>
       <div style={{marginTop:8}}> 
          <FontAwesomeIcon icon={['fab', 'youtube']} style={{fontSize:14, marginRight:8}}/>
          <FontAwesomeIcon icon={['fab', 'instagram']} style={{fontSize:14, marginRight:8}}/>
          <FontAwesomeIcon icon={['fab', 'facebook']} style={{fontSize:14, marginRight:8}}/>
          <FontAwesomeIcon icon={['fab', 'x-twitter']} style={{fontSize:14, marginRight:8}}/>
          <FontAwesomeIcon icon={['fab', 'linkedin']} style={{fontSize:14, marginRight:8}}/>
        </div>
        <p style={{fontSize:14, marginTop:3}}>ALLEN Career Institute Pvt. Ltd. © All Rights Reserved.</p>
      </div>
      <div>
        <img src='17328d9501dff1c454bbec324d26a81f.png' style={{width:60, height:40}}></img>
      </div>
     </div>

    </>
  )
}

export default App;
