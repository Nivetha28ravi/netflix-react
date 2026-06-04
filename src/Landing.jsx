import img3 from "./assets/img3.jpg"
import mismatch from "./assets/mismatch.jpg"
import hiddenlove from "./assets/hiddenlove.jpg"
import kit from "./assets/kit.jpg"
import royals from "./assets/royals.jpg"
import jai from "./assets/jai.jpg"
import om from "./assets/om.jpg"
import test from "./assets/test.webp"
import maa from "./assets/maa.jpg"


function Landing()
{
    return(
        <div className="container_1">

            <div className="navbar">
                
                <img width="59" height="59" src="https://img.icons8.com/external-tal-revivo-shadow-tal-revivo/48/external-netflix-an-american-video-on-demand-service-logo-shadow-tal-revivo.png" alt="external-netflix-an-american-video-on-demand-service-logo-shadow-tal-revivo"/>
                <div className="navbar_1">
                    <img width="32" height="32" src="https://img.icons8.com/skeuomorphism/32/search.png" alt="search"/>
                     <p>Home</p>
                     <p>Shows</p>
                     <p>Movies</p>
                     <p>My Netflix</p>
                </div>
                <div className="navbar_2">
                     <p>13:10</p>
                </div>
            </div>

            <div className="n_content">
                 <img src={img3} alt="Series1" />

                 <div className="content-btn">
                    <button>Play</button>
                 <button style={{backgroundColor:"transparent", border:"1px solid white",color:"skyblue"}}>More Info</button>
                 </div>
            </div>
           
           <div className="content_list">
              <h1>My List</h1>
              <div className="list1">
                <img src={mismatch} alt="Series2" />
                <img src={hiddenlove} alt="Series3" />
                <img src={kit} alt="Series4"/>
                <img src={royals} alt="Series5"/>
              </div>
           </div>

            <div className="content_list">
              <h1>Indian Drama Movies</h1>
              <div className="list1">
                <img src={jai} alt="Series6" />
                <img src={om} alt="Series7" />
                <img src={test} alt="Series8"/>
                <img src={maa} alt="Series9"/>
              </div>
           </div>

        </div>
    )
}
export default Landing