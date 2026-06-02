import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from './PlayersList';

function App() {
  return (
    <>
      <div className="App">

        {/* Barre de navigation */}
        <Navbar bg="danger" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">⚽ FootballApp</Navbar.Brand>
            <Navbar.Toggle aria-controls="navbar-nav" />
            <Navbar.Collapse id="navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#">Accueil</Nav.Link>
                <Nav.Link href="#">Joueurs</Nav.Link>
                <Nav.Link href="#">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* En-tête */}
        <Container className="my-5 text-center">
          <h1 style={{ fontWeight: 'bold', color: '#212529' }}>
            Les Meilleurs Joueurs du Monde
          </h1>
          <p className="lead text-muted">
            Découvrez les stars du football mondial
          </p>
        </Container>

        {/* Liste des joueurs */}
        <PlayersList />

      </div>
    </>
  );
}

export default App;
