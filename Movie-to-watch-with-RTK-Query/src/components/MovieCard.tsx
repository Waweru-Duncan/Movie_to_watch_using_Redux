import { useEffect, useState } from 'react'
import axios from 'axios'
import { useForm, type SubmitHandler } from 'react-hook-form'
import type { MovieToWatch } from "../Types/Types"
import { movieApi } from '../features/movie-to-watchAPI'

type FormValues = {
  movie_name: string
  release_date: string
  is_watched: boolean
}

const MovieCard = () => {

    // RTQ query 
    const { data: moviesData=[], error, isLoading:movieIsLoading, refetch } = movieApi.useGetAllMoviesQuery()
    console.log("🚀 ~ MovieCard ~ moviesData:", moviesData)
    


//   const [movies, setMovies] = useState<MovieToWatch[]>([])
//   const [loading, setLoading] = useState<boolean>(false)
  const [adding, setAdding] = useState<boolean>(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>()

//   const fetchMovies = async () => {
//     setLoading(true)
//     try {
//       const response = await axios.get<MovieToWatch[]>('http://localhost:3000/api/movies')
//       setMovies(response.data)
//     } catch (error) {
//       console.error('Error fetching movies:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      setAdding(true)
      const response = await axios.post('http://localhost:3000/api/movies', data)
      alert(response.data.message)
    //   fetchMovies()
      reset()
    } catch (error) {
      console.error('Error adding movie:', error)
    } finally {
      setAdding(false)
    }
  }

  const deleteMovie = async (id: number) => {
    try {
      const response = await axios.delete(`http://localhost:3000/api/movies/${id}`)
      alert(response.data.message)
    //   fetchMovies()
    } catch (error) {
      console.error('Error deleting movie:', error)
    }
  }
const toggleWatched = async (id: number, currentStatus: boolean) => {
  try {
    await axios.patch(`http://localhost:3000/api/movies/${id}`, {
      is_watched: !currentStatus
    });
    // Trigger a refetch of the movies data after updating
    refetch();
  } catch (error) {
    console.error('Error toggling watched status:', error);
    alert('Failed to update movie status');
  }
};

//   useEffect(() => {
//     fetchMovies()
//   }, [])

  return (
    <div style={{
      padding: '5px',
      maxWidth: '1200px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '5px', color: 'white' }}>
        <h2>Movies to Watch</h2>
      </div>

      {/* Add Movie Form */}
      <div style={{
        background: 'white',
        padding: '15px',
        maxWidth: '600px',
        margin: '0 auto 30px auto',
        borderRadius: '15px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ color: '#333', marginTop: '0', marginBottom: '2px', textAlign: 'center' }}>
          🎬 Add New Movie
        </h3>
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ display: 'flex', gap: '2px' }}>
            <input
              {...register("movie_name", { required: "Movie name is required!", minLength: { value: 2, message: "Movie name must be at least 2 characters!" } })}
              placeholder="🎭 Movie Name"
              style={{
                flex: '1',
                padding: '8px',
                border: '2px solid #e9ecef',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <input
              {...register("release_date", { required: "Release date is required!", pattern: { value: /^\d{4}-\d{2}-\d{2}$/, message: "Invalid date format. Use YYYY-MM-DD." } })}
              type="date"
              style={{
                flex: '1',
                padding: '12px',
                border: '2px solid #e9ecef',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
          </div>
          <div>
            {errors.movie_name && <span style={{ color: 'red' }}>{errors.movie_name.message}</span>}
            {errors.release_date && <span style={{ color: 'red' }}>{errors.release_date.message}</span>}
          </div>
          <button
            type="submit"
            style={{
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              padding: '12px 20px',
              borderRadius: '8px',
              fontSize: '1.1rem',
              cursor: 'pointer',
              fontWeight: 'bold',
              marginTop: '2px'
            }}
          >
            {adding ? 'Adding...' : '➕ Add Movie'}
          </button>
        </form>
      </div>

      {/* Movies Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '25px',
        padding: '0 10px'
      }}>
        {movieIsLoading ? (
          <div style={{
            gridColumn: '1 / -1',
            background: 'rgba(255,255,255,0.9)',
            borderRadius: '15px',
            padding: '30px',
            color: '#667eea',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '15px' }}>⏳</div>
            <p style={{ margin: 0, fontSize: '1.0rem', fontWeight: '600' }}>Loading movies...</p>
          </div>
        ) : moviesData && moviesData.length === 0 ? (
          <div style={{
            gridColumn: '1 / -1',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: '12px',
            padding: '28px',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <p style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>🎬 No movies to display. 😏</p>
            {/* <button 
              onClick={refetch}
              style={{
                marginTop: '10px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: 'none',
                background: '#ffffff',
                color: '#5b21b6',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Refresh
            </button> */}
          </div>
        ) : (
          moviesData &&  moviesData.map(movie => (
            <MovieItem 
              key={movie.movie_id}
              movie={movie}
              onDelete={deleteMovie}
              onToggleWatch={toggleWatched}
            />
          ))
        )}
      </div>
    </div>
  )
}

// MovieItem subcomponent
interface MovieItemProps {
  movie: MovieToWatch
  onDelete: (id: number) => void
  onToggleWatch: (id: number, currentStatus: boolean) => void
}

const MovieItem = ({ movie, onDelete, onToggleWatch }: MovieItemProps) => {
  return (
    <div style={{
      background: 'white',
      borderRadius: '15px',
      padding: '20px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      border: `3px solid ${movie.is_watched ? '#00b894' : '#fdcb6e'}`,
      position: 'relative'
    }}>
      {/* ... Rest of your existing MovieCard UI ... */}
      <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
        <button
          onClick={() => onToggleWatch(movie.movie_id, movie.is_watched)}
          style={{
            flex: '1',
            background: movie.is_watched ? '#00b894' : '#fdcb6e',
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '0.9rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          {movie.is_watched ? '↩️ Mark Unwatched' : '✅ Mark Watched'}
        </button>
        <button
          onClick={() => onDelete(movie.movie_id)}
          style={{
            background: '#e17055',
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '0.9rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          🗑️ Remove
        </button>
      </div>
    </div>
  )
}

export default MovieCard