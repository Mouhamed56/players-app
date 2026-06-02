import React from 'react';
import { Card, Badge } from 'react-bootstrap';

// Déstructuration de tous les attributs du joueur
function Player({ nom, equipe, nationalite, numero, age, image }) {
  return (
    <Card
      style={{
        width: '18rem',
        margin: '15px auto',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.15)',
        overflow: 'hidden',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <Card.Img
        variant="top"
        src={image}
        alt={nom}
        style={{
          height: '220px',
          objectFit: 'cover',
          objectPosition: 'top',
        }}
      />
      <Card.Body style={{ backgroundColor: '#f8f9fa' }}>
        <Card.Title
          style={{
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: '#212529',
            marginBottom: '10px',
          }}
        >
          {nom}
        </Card.Title>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: '600', color: '#6c757d' }}>⚽ Équipe</span>
            <span style={{ color: '#212529' }}>{equipe}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: '600', color: '#6c757d' }}>🌍 Nationalité</span>
            <span style={{ color: '#212529' }}>{nationalite}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: '600', color: '#6c757d' }}>👕 Numéro</span>
            <Badge bg="danger" style={{ fontSize: '0.9rem' }}>#{numero}</Badge>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: '600', color: '#6c757d' }}>🎂 Âge</span>
            <span style={{ color: '#212529' }}>{age} ans</span>
          </div>

        </div>
      </Card.Body>
    </Card>
  );
}

// Props par défaut
Player.defaultProps = {
  nom: 'Joueur Inconnu',
  equipe: 'Équipe Inconnue',
  nationalite: 'Nationalité Inconnue',
  numero: 0,
  age: 0,
  image: 'https://via.placeholder.com/300x220?text=Joueur',
};

export default Player;
