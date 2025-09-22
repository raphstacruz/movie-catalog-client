import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function MovieCard({ movieProp }) {
	const { _id, title } = movieProp;
	
	return (
		<Card className="movie-card h-100 shadow-sm border-0">
			<Card.Img variant="top" src="https://cdn-icons-png.freepik.com/512/2798/2798007.png" alt={`${title} poster`} className="movie-img"/>
			<Card.Body className="d-flex flex-column">
				<Card.Title className="fs-6 fw-bold text-truncate">{title}</Card.Title>
				<div className="mt-auto">
					<Link className="btn btn-primary w-100" to={`/movies/${_id}`}>
						Details
					</Link>
				</div>
			</Card.Body>
		</Card>
	);
}
