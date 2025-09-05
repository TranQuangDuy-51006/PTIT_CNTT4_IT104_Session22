import React, { useEffect, useState } from "react";
import type { Student } from "./Students";

interface Props {
  onSave: (student: Student) => void;
  editingStudent: Student | null;
  viewingStudent: Student | null;
}

export default function StudentForm({
  onSave,
  editingStudent,
  viewingStudent,
}: Props) {
  const [form, setForm] = useState<Student>({
    id: "",
    code: "",
    name: "",
    age: 0,
    gender: "Nam",
    birthday: "",
    birthplace: "Hà Nội",
    address: "",
  });

  useEffect(() => {
    if (editingStudent) setForm(editingStudent);
    else if (viewingStudent) setForm(viewingStudent);
    else
      setForm({
        id: "",
        code: "",
        name: "",
        age: 0,
        gender: "Nam",
        birthday: "",
        birthplace: "Hà Nội",
        address: "",
      });
  }, [editingStudent, viewingStudent]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!viewingStudent) {
      onSave({ ...form, age: Number(form.age) });
    }
  };

  const isViewMode = !!viewingStudent;

  return (
    <div className="card-body">
      <h3 className="card-title">
        {isViewMode
          ? "Xem thông tin"
          : editingStudent
          ? "Cập nhật sinh viên"
          : "Thêm sinh viên"}
      </h3>
      <form className="form-sample" onSubmit={handleSubmit}>
        <div className="form-group row">
          <label className="col-sm-3 col-form-label">Mã sinh viên</label>
          <div className="col-sm-9">
            <input
              type="text"
              className="form-control"
              name="code"
              value={form.code}
              onChange={handleChange}
              disabled={isViewMode}
              required
            />
          </div>
        </div>

        <div className="form-group row">
          <label className="col-sm-3 col-form-label">Tên sinh viên</label>
          <div className="col-sm-9">
            <input
              type="text"
              className="form-control"
              name="name"
              value={form.name}
              onChange={handleChange}
              disabled={isViewMode}
              required
            />
          </div>
        </div>

        <div className="form-group row">
          <label className="col-sm-3 col-form-label">Tuổi</label>
          <div className="col-sm-9">
            <input
              type="number"
              className="form-control"
              name="age"
              value={form.age}
              onChange={handleChange}
              disabled={isViewMode}
              required
            />
          </div>
        </div>

        <div className="form-group row">
          <label className="col-sm-3 col-form-label">Giới tính</label>
          <div className="col-sm-9">
            <select
              className="form-control"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              disabled={isViewMode}
            >
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
          </div>
        </div>

        <div className="form-group row">
          <label className="col-sm-3 col-form-label">Ngày sinh</label>
          <div className="col-sm-9">
            <input
              type="date"
              className="form-control"
              name="birthday"
              value={form.birthday}
              onChange={handleChange}
              disabled={isViewMode}
            />
          </div>
        </div>

        <div className="form-group row">
          <label className="col-sm-3 col-form-label">Nơi sinh</label>
          <div className="col-sm-9">
            <select
              className="form-control"
              name="birthplace"
              value={form.birthplace}
              onChange={handleChange}
              disabled={isViewMode}
            >
              <option value="Hà Nội">Hà Nội</option>
              <option value="TP.HCM">TP.HCM</option>
              <option value="Đà Nẵng">Đà Nẵng</option>
              <option value="Khác">Khác</option>
            </select>
          </div>
        </div>

        <div className="form-group row">
          <label className="col-sm-3 col-form-label">Địa chỉ</label>
          <div className="col-sm-9">
            <textarea
              className="form-control"
              name="address"
              value={form.address}
              onChange={handleChange}
              disabled={isViewMode}
            />
          </div>
        </div>

        {!isViewMode && (
          <button type="submit" className="btn btn-primary me-2">
            {editingStudent ? "Cập nhật" : "Thêm mới"}
          </button>
        )}
      </form>
    </div>
  );
}
