import React, { useEffect, useState } from 'react';
import axios from "axios";
import Card from './Card';
import './Movie.css'

const Movie = () => {
  const API = "http://www.omdbapi.com/?s=titanic&apikey=23eea695";

  const [data, setData] = useState([]);

  const getMovieData = async () => {
    try {
      const res = await axios.get(API);
      console.log(res.data);

      if (res.data.Search) {
        setData(res.data.Search);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getMovieData();
  }, []);

  return (
    <ul className='container'>
      {data.map((curElem) => {
        return <Card key={curElem.imdbID} movieData={curElem} />;
      })}
    </ul>
  )
}

export default Movie;