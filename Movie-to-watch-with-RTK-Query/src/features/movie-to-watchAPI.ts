import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { MovieToWatch } from '../Types/Types'

export const movieApi=createApi({
    reducerPath: 'movieApi',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3000/api/'}),
    endpoints:(build)=>({
        //getting all movies
        getAllMovies:build.query<MovieToWatch[],void>({
            query: ()=>`movies`
        }),

        //adding movies
        addMovie:build.mutation({
            query:(newMovie)=>({
                url:'movies',
                method:'POST',
                body:newMovie
            })
        })
    }),
})

