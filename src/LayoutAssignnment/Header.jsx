import './Headerstyle.css'
// import car from './LayoutAssignnment/carlogo.png'
const Header=()=>{



    return(<>
    <div className="head">
       <div className="nav">
        <img src="Black and White BMW Roundel Emblem.png" alt=""   />
             <div className='navbar'>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Blog</li>
                    <li>History</li>
                    <li>Contact</li>
                </ul>

            </div>

            <button  id='login'>Login</button>
       

       </div>
    </div>
    
    
    </>)
}

export default Header