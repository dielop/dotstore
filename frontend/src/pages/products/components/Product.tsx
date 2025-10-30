import { useEffect, useState } from "react";
import { Card, Button } from "react-bootstrap";
import type { ProductType } from "../../../types/Product";

export interface ProductProps {
  product: ProductType;
}

function Product({ product }: ProductProps) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const isInCart = storedCart.some(
      (item: ProductType) => item.id === product.id
    );
    setAdded(isInCart);
  }, [product.id]);

  const handleToggleCart = () => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");

    let updatedCart;
    if (added) {
      updatedCart = storedCart.filter(
        (item: ProductType) => item.id !== product.id
      );
    } else {
      updatedCart = [...storedCart, product];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setAdded(!added);
  };

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={product.image} alt={product.title} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>Stock: {product.quantity}</Card.Text>
        <Card.Text>${product.price}</Card.Text>

        <Button
          variant={added ? "success" : "primary"}
          className="w-100"
          onClick={handleToggleCart}
        >
          {added ? "✓ Añadido al carrito" : "Agregar al carrito"}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Product;
