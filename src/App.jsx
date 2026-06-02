import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Movie from './pages/Movie'
import Fav from './pages/Fav'
import Saw from './pages/Saw'
import Profile from './pages/Profile'
import { BrowserRouter, Routes, Route} from "react-router-dom"
import Details from './pages/Details'

function App() {

  const movie = [
        {id:1, name: "Dhurander 1" , rating: 5, releaseDate: "2025", ageRestriction: "18+", lang:"Hindi", genre: "Thiller", summary: "A spy movie", img : "https://m.media-amazon.com/images/M/MV5BMzFiNTVkZjYtM2I3Yi00MGNjLWEyYTAtMGViNGExZmMzMGMzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", cast : ["Akshay ", "Katrina "], duration: "2hr 30min", director: ["Shashank Khaitan"], writer: ["Shashank Khaitan"],production: ["Yash Raj Films"], trailer: "https://www.youtube.com/watch?v=IObdatSjQSM"},
        {id:2, name: "Tees Maar Khan" , rating: 5, releaseDate: "2010", ageRestriction: "18+", lang:"Hindi", genre: "Comedy", summary: "Chor wala", img : "https://m.media-amazon.com/images/M/MV5BNTk1NTM5NDYwNl5BMl5BanBnXkFtZTcwMDI2MTYxNA@@._V1_FMjpg_UX1000_.jpg", cast : ["Akshay ", "Katrina "], duration: "2hr 15min", director: ["Shashank Khaitan"], writer: ["Shashank Khaitan"], production: ["Yash Raj Films"]},
        {id:3, name: "Fault in our stars" , rating: 5, releaseDate: "2014", ageRestriction: "18+", lang:"English", genre: "Emotional", summary: "Koi toh marta hai last me", img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnWLe1BbpojWTCzsSnP9OLDG_WGSnpNOu2Sr5Nqzomxi3pXyMPJprnRnQwh_IdQdwWQlsLnw&s=10", cast : ["Akshay ", "Katrina "], duration: "2hr 10min", director: ["Shashank Khaitan"], writer: ["Shashank Khaitan"], production: ["Yash Raj Films"], trailer: "https://www.youtube.com/watch?v=IObdatSjQSM"},
        {id:4, name: "The girl next door" , rating: 3, releaseDate: "2004", ageRestriction: "18+", lang:"English", genre: "Rom-Com", summary: "A girl movies next door that changes his life", img : "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSWDJFZViHkB7EUCEZYBLSuuiLYPDoLg5gnSpXt9MtnoUt7xTjF", cast : ["Akshay ", "Katrina "], duration: "1hr 45min", director: ["Shashank Khaitan"], writer: ["Shashank Khaitan"], production: ["Yash Raj Films"], trailer: "https://www.youtube.com/watch?v=IObdatSjQSM"},
        {id:5, name: "3 Idiots" , rating: 5, releaseDate: "2009", ageRestriction: "13+", lang:"Hindi", genre: "Comedy, Romance", summary: "Three friends who are always together", img : "https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_QL75_UY281_CR3,0,190,281_.jpg", cast : ["Akshay ", "Katrina "], duration: "2hr 30min", director: ["Shashank Khaitan"], writer: ["Shashank Khaitan"], production: ["Yash Raj Films"], trailer: "https://www.youtube.com/watch?v=IObdatSjQSM"},
        {id:6, name: "Titanic" , rating: 4, releaseDate: "1997", ageRestriction: "17+", lang:"English", genre: "Adventure, Romance", summary: "Titanic Ship sink hota hai, very sad ending", img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnWLe1BbpojWTCzsSnP9OLDG_WGSnpNOu2Sr5Nqzomxi3pXyMPJprnRnQwh_IdQdwWQlsLnw&s=10", cast : ["Akshay ", "Katrina "], duration: "2hr 15min", director: ["Shashank Khaitan"], writer: ["Shashank Khaitan"],production: ["Yash Raj Films"], trailer: "https://www.youtube.com/watch?v=IObdatSjQSM"},
        {id:7, name: "The help" , rating: 4, releaseDate: "2011", ageRestriction: "17+", lang:"English", genre: "Drama, Comedy", summary: "Black ppl get their rights", img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThoPdJN2gzMEO9WQ1ssN2F1CCwQzYhJa64E6IivfCrbJGzsT4JsLIn5CbmYzqhWtlmAzOgyw&s=10", cast : ["Akshay ", "Katrina "], duration: "2hr 15min", director: ["Shashank Khaitan"], writer: ["Shashank Khaitan"], production: ["Yash Raj Films"], trailer: "https://www.youtube.com/watch?v=IObdatSjQSM"},
       
    ];

  return (
    <>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path="/" element = {<Movie movies={movie}/>}></Route>
          <Route path="/fav" element = {<Fav/>}></Route>
          <Route path="/profile" element = {<Profile/>}></Route>
          <Route path="/saw" element = {<Saw/>}></Route>
          <Route path="/movie/:id" element = {<Details movies={movie}/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
