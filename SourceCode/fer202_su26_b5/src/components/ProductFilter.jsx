import { Col, Form, Row } from "react-bootstrap";

const ProductFilter = ({keyword, setKeyword}) => {
    return (
    <Form>
      <Row className="gx-2 my-2">
        <Form.Group as={Col} md={12}>
          <Form.Control
            type="text"
            placeholder="Enter title search ..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </Form.Group>
      </Row>
    </Form>
    );
}

export default ProductFilter;