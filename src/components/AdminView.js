import { useState, useEffect } from 'react';
import { Table } from 'react-bootstrap';
import EditMovie from './EditMovie';
import DeleteMovie from './DeleteMovie';
import { Link } from 'react-router-dom';

export default function AdminView({ moviesData, fetchData }) {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const moviesArr = moviesData.map((movie) => (
      <tr key={movie._id}>
        <td className="fw-semibold">{movie.title}</td>

        {/* clamp long descriptions */}
        <td className="clamp-2 text-muted">{movie.description}</td>

        <td>{movie.director || '—'}</td>
        <td className="text-nowrap">{movie.year || '—'}</td>

        {/* support string or array genres */}
        <td>
          {Array.isArray(movie.genre)
            ? movie.genre.map((g, i) => (
                <span key={i} className="badge bg-secondary-subtle text-secondary-emphasis me-1">
                  {g}
                </span>
              ))
            : (movie.genre || '—')}
        </td>

        <td className="text-center">
          <div className="d-flex gap-2 justify-content-center">
            <EditMovie movie={movie._id} fetchData={fetchData} />
            <DeleteMovie movie={movie._id} fetchData={fetchData} />
          </div>
        </td>
      </tr>
    ));

    setRows(moviesArr);
  }, [moviesData, fetchData]);

  return (
    <>
      <div className="text-center mb-4">
        <h1 className="my-3">Admin Dashboard</h1>
        <Link to="/addMovie" className="btn btn-primary">Add Movie</Link>
      </div>

      <div className="table-responsive table-wrap shadow-sm rounded-2 mx-5">
        <Table hover className="align-middle mb-0 table-modern">
          <thead className="table-light sticky-top">
            <tr className="text-center text-uppercase small text-muted">
              <th>Name</th>
              <th>Description</th>
              <th>Director</th>
              <th>Year</th>
              <th>Genre</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>{rows.length ? rows : (
            <tr>
              <td colSpan={6} className="text-center py-5 text-muted">No movies found.</td>
            </tr>
          )}</tbody>
        </Table>
      </div>
    </>
  );
}
