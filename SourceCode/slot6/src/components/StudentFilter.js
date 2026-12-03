import { useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";

const StudentFilter = ({ students, keyword, setKeyword, major, setMajor }) => {
  // lấy dữ liệu từ App.js sau đó dùng Set để loại bỏ đi ký tự trùng lặp
  const majors = [...new Set(students.map((s) => s.major))];

  console.log(majors);

  return (
    <Form>
      <Row className="gx-2 my-2">
        <Form.Group as={Col} md={8} controlId="controls-email">
          <Form.Control
            type="text"
            placeholder="Search Student ..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </Form.Group>
        <Form.Group as={Col} md={4} controlId="controls-major">
          <Form.Select
            value={major}
            onChange={(event) => setMajor(event.target.value)}
          >
            <option value={""}>All major</option>
            {majors.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </Form.Select>
        </Form.Group>
      </Row>
    </Form>
  );
};

export default StudentFilter;
