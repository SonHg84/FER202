import { useEffect, useState } from "react";
import { Button, Card, Col, Form, Row } from "react-bootstrap";

const initialFormState = {
  studentCode: "",
  name: "",
  age: "",
  gender: "Male", // Đồng bộ với "Male" / "Female" trong db.json
  email: "",
  major: "Software Engineering", // Đồng bộ tên chuyên ngành đầy đủ
  gpa: "",
  status: true,
};

const StudentForm = ({ editingStudent, onSave, onCancelEdit }) => {
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
    } else {
      setFormData(initialFormState);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "status" ? value === "true" : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      age: Number(formData.age),
      gpa: Number(formData.gpa),
    };
    onSave(payload);
    setFormData(initialFormState);
  };

  return (
    <Card className="mb-4 shadow-sm fix-form">
      <Card.Header className="fw-bold">
        {editingStudent
          ? `Cập nhật sinh viên: ${editingStudent.name} (${editingStudent.studentCode})`
          : "Thêm sinh viên mới"}
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Row className="g-3 text-start">
            <Col md={12}>
              <Form.Group>
                <Form.Label>Mã SV</Form.Label>
                <Form.Control
                  type="text"
                  name="studentCode"
                  placeholder="VD: HE180011"
                  value={formData.studentCode}
                  onChange={handleChange}
                  required
                  readOnly={Boolean(editingStudent)}
                  className={editingStudent ? "readOnlySv" : ""}
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Họ tên</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Tuổi</Form.Label>
                <Form.Control
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  min={16}
                  max={100}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Giới tính</Form.Label>
                <Form.Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Chuyên ngành</Form.Label>
                <Form.Select
                  name="major"
                  value={formData.major}
                  onChange={handleChange}
                >
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Information Systems">Information Systems</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>GPA (Hệ 10)</Form.Label>
                <Form.Control
                  type="number"
                  step="0.1"
                  name="gpa"
                  value={formData.gpa}
                  onChange={handleChange}
                  min={0}
                  max={10} // Sửa thành hệ 10 theo dữ liệu db.json
                  required
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Trạng thái</Form.Label>
                <Form.Select
                  name="status"
                  value={String(formData.status)}
                  onChange={handleChange}
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <div className="mt-3 d-flex justify-content-end gap-2">
            <Button
              type="submit"
              variant={editingStudent ? "warning" : "primary"}
            >
              {editingStudent ? "Lưu thay đổi" : "Thêm sinh viên"}
            </Button>
            {editingStudent && (
              <Button type="button" variant="secondary" onClick={onCancelEdit}>
                Hủy sửa
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default StudentForm;