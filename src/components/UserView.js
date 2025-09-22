import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from './MovieCard';

export default function UserView({ moviesData }) {
	const [movies, setMovies] = useState([]);
	
	useEffect(() => {
		const moviesArr = moviesData.map((movie) => (
			<Col key={movie._id} xs={12} sm={6} md={4} lg={3} xl={2}>
			<MovieCard movieProp={movie} />
			</Col>
		));
		setMovies(moviesArr);
	}, [moviesData]);
	
	return (
		<section className="userview-section py-4">
			<Container>
				<h1 className="text-center mb-4">Explore Movies & TV Shows</h1>
				<Row className="g-4 mt-3">{movies}</Row>
			</Container>
		</section>
	);
}
