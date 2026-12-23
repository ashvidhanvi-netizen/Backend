import {Link} from 'react-router-dom'

const Navbar = ()=>{

    return (
        <>
       <nav className="flex justify-between bg-gray-200 p-4">
    <div>Logo</div>

    <div className="flex gap-5">
        <Link to="/">Array</Link>
        <Link to="/ArrayOfObjects">Array of Objects</Link>
    </div>
</nav>
       
        </>
    )
}
export default Navbar;