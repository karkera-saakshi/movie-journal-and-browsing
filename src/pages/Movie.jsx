import './Movie.css'
import App from '../App'
import { Link } from "react-router-dom";
function Movie(props) {
    let cards = props.movies.map((m)=>{
            let stars = [1,2,3,4,5].map((rating)=>{
                if(m.rating>=rating)
                {
                    return "★ "
                }
                else{
                    return "☆ "
                }
            })
            return (
                <Link to= {`/movie/${m.id}`}>
                    <div className="movieCard" >
                    <img src={m.img} className='img'/> <br />
                    <p className='name'>{m.name}</p>
                    <p className='stars'>{stars}</p>
                    </div>
                </Link>
                    
            );
        })
    return <div className="movieGrid">{cards}</div>;
}
export default Movie;