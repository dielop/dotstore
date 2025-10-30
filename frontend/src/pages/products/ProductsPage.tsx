import { Row, Col } from "react-bootstrap";
import Product from "./components/Product";
import defaultImage from "@assets/taza_nucha.webp";
import type { ProductType } from "../../types/Product";

const data: ProductType[] = [
  {
    id: 1,
    sku: "NUC25",
    title: "Articulo 1",
    price: 2000,
    discount: 10,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 2,
    sku: "NUC25",
    title: "Articulo 2",
    price: 2500,
    discount: 5,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 3,
    sku: "NUC25",
    title: "Articulo 3",
    price: 3000,
    discount: 0,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 4,
    sku: "NUC25",
    title: "Articulo 4",
    price: 1800,
    discount: 15,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 5,
    sku: "NUC25",
    title: "Articulo 4",
    price: 1800,
    discount: 15,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 6,
    sku: "NUC25",
    title: "Articulo 4",
    price: 1800,
    discount: 15,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 7,
    sku: "NUC25",
    title: "Articulo 4",
    price: 1800,
    discount: 15,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 8,
    sku: "NUC25",
    title: "Articulo 4",
    price: 1800,
    discount: 15,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 9,
    sku: "NUC25",
    title: "Articulo 4",
    price: 1800,
    discount: 15,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 10,
    sku: "NUC25",
    title: "Articulo 4",
    price: 1800,
    discount: 15,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
  {
    id: 11,
    sku: "NUC25",
    title: "Articulo 4",
    price: 1800,
    discount: 15,
    image: defaultImage,
    quantity: 1,
    color: "1",
  },
];

function ProductsPage() {
  return (
    <Row className="mx-auto">
      {data.map((product) => (
        <Col key={product.id} xs={12} sm={6} md={4} lg={2} className="mb-4">
          <Product product={product} />
        </Col>
      ))}
    </Row>
  );
}

export default ProductsPage;
