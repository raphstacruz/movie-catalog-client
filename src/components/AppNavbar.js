import { useContext, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import UserContext from "../context/UserContext";

export default function AppNavbar() {
	const { user } = useContext(UserContext);
	const navRef = useRef(null);
	const [open, setOpen] = useState(false);
	
	return (
		<nav ref={navRef} className="navbar navbar-expand-md navbar-dark fixed-top bg-dark py-4">
			<div className="container">
				{/* Brand */}
				<Link className="navbar-brand" id="logo" to="/">FILM CATALOG</Link>
				
				{/* Custom toggler */}
				<button
				className={`navbar-toggler d-flex d-md-none flex-column justify-content-around ${ open ? "" : "collapsed" }`} type="button" aria-controls="navbarNav" aria-expanded={open ? "true" : "false"} aria-label="Toggle navigation" onClick={() => setOpen((prev) => !prev)}>
				<span className="toggler-icon top-bar"></span>
				<span className="toggler-icon middle-bar"></span>
				<span className="toggler-icon bottom-bar"></span>
			</button>
			
			{/* Collapsible nav */}
			<div className={`collapse navbar-collapse ${open ? "show" : ""}`} id="navbarNav">
				<ul className="navbar-nav ms-auto">
					{user.id !== null ? (
						user.isAdmin ? (
						<>
						<li className="nav-item">
							<NavLink to="/movies" className="nav-link">
								DASHBOARD
							</NavLink>
						</li>
						<li className="nav-item">
							<Link to="/logout" className="nav-link">
								LOGOUT
							</Link>
						</li>
						</>
						) : (
						<>
						<li className="nav-item">
							<NavLink to="/movies" className="nav-link">
								MOVIES
							</NavLink>
						</li>
						<li className="nav-item">
							<Link to="/logout" className="nav-link">
								LOGOUT
							</Link>
						</li>
						</>
						)
						) : (
						<>
						<li className="nav-item">
							<NavLink to="/movies" className="nav-link">
								MOVIES
							</NavLink>
						</li>
						<li className="nav-item">
							<Link to="/login" className="nav-link">
								LOGIN
							</Link>
						</li>
						<li className="nav-item">
							<Link to="/register" className="nav-link">
								REGISTER
							</Link>
						</li>
						</>
						)}
					</ul>
				</div>
			</div>
		</nav>
	);
}
