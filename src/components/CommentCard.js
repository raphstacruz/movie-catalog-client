import { Card, Col } from 'react-bootstrap';

export default function CommentCard({ commentProp = {} }) {
  const { _id, comment, userId } = commentProp || {};

  // Try to show a friendly author string
  const author =
    (userId && (userId.name || userId.email || userId.username)) ||
    (typeof userId === 'string' ? `User ${userId}` : userId?._id ? `User ${userId._id}` : 'Anonymous');

  return (
    <Col xs={12}>
      <Card className="mt-3 shadow-sm border-0">
        <Card.Body>
          <Card.Text className="mb-1">{comment || '—'}</Card.Text>
          <small className="text-muted">By: {author}</small>
        </Card.Body>
      </Card>
    </Col>
  );
}
