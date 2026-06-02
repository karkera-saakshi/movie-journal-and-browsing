import { useParams } from "react-router-dom";
function Details({movies}) {
    let {id} = useParams();
    let detail = movies.find((m)=>{
        if(Number(m.id) == id)
        {
            return true;
        }
        
    })
    if (!detail) return <div>Movie not found</div>;
    let actor = detail.cast.map((c)=>{
        return <span>{c}</span>
    })
    let director = detail.director.map((c)=>{
        return <span>{c}</span>
    })
    let writer = detail.writer.map((c)=>{
        return <span>{c}</span>
    })
    let production = detail.production.map((c)=>{
        return <span>{c}</span>
    })
    let stars = [1,2,3,4,5].map((rating)=>{
                if(detail.rating>=rating)
                {
                    return "★ "
                }
                else{
                    return "☆ "
                }
            })
    return (
        
        <div>
            <img src={detail.img} alt={detail.name} />
            <button onClick={()=>window.open(detail.trailer, "_blank")}>Watch Trailer</button>
            <button>Add to Watchlist</button>
            <button>Already Watched</button>
            <p>{detail.summary}</p>
            <p>{detail.genre}</p>
            <p>Director: <br />{director}</p>
            <p>Writer: <br />{writer}</p>
            <p>Production: <br />{production}</p>
            <p>Cast: <br />{actor}</p>
            <p>Release Date: {detail.releaseDate}</p>
            <p>Duration: {detail.duration}</p>
            <p>Rating: {stars}</p>
            <p>Age Restriction: {detail.ageRestriction}</p>
            <p>Language: {detail.lang}</p>
            
        </div>
    );
}
export default Details;