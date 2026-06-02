import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Player from './Player';
import players from './players';

function PlayersList() {
  return (
    <Container className="my-5">
      <h2
        className="text-center mb-5"
        style={{
          fontWeight: 'bold',
          color: '#212529',
          borderBottom: '3px solid #dc3545',
          paddingBottom: '10px',
          display: 'inline-block',
        }}
      >
        🏆 Liste des Joueurs
      </h2>

      <Row className="justify-content-center">
        {players.map((player) => (
          <Col key={player.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            {/* Opérateur de propagation pour passer toutes les props */}
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
