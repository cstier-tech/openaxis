import Card from 'react-bootstrap/Card';
import { TinyColor } from '@ctrl/tinycolor';

function ColorCard({ hex, name }) {
  const color = new TinyColor(hex);
  return (
    <Card className="small">
        <Card.Img variant="top" style={{ backgroundColor: hex }} className="p-5" />
      <Card.Body>
        <Card.Text className="text-start small">
            <strong>{name}</strong>
            <small className="d-block muted">Hex: {hex}</small>
            <small className="d-block muted">HSL: {color.toHslString()}</small>
            <small className="d-block muted">RGB: {color.toRgbString()}</small>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ColorCard;