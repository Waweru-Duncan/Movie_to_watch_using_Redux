CREATE TABLE Movies (
  movie_id INT IDENTITY(1,1) PRIMARY KEY,
  movie_name VARCHAR(255) NOT NULL,
  release_date DATE,
  is_watched BIT DEFAULT 0,
  created_at DATETIME2 DEFAULT GETDATE()
);
SELECT*FROM Movies

INSERT INTO Movies (movie_name, release_date, is_watched)
VALUES
('Inception', '2010-07-16', 1),
('The Dark Knight', '2008-07-18', 1),
('Interstellar', '2014-11-07', 0),
('Oppenheimer', '2023-07-21', 0),
('Avatar: The Way of Water', '2022-12-16', 1),
('The Matrix Resurrections', '2021-12-22', 0),
('Dune: Part One', '2021-10-22', 1),
('The Batman', '2022-03-04', 1),
('Spider-Man: No Way Home', '2021-12-17', 1),
('Everything Everywhere All at Once', '2022-03-25', 0);
