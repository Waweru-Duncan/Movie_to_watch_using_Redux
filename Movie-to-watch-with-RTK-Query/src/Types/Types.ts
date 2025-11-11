
export interface MovieToWatch {
    movie_id: number
    movie_name: string
    release_date: string
    is_watched: boolean
    created_at: string
}

export type FormValues = {
  movie_name: string
  release_date: string
  is_watched: boolean
}