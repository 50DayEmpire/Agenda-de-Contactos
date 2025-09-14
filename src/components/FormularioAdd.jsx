import React, { useState } from "react";
import { v4 as uuid } from "uuid";

const FormularioAdd = ({ dispatch }) => {
  const [data, setData] = useState({ nombre: "", numero: "" });

  const { nombre, numero } = data;

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const actionAdd = {
    type: "add",
    payload: { id: uuid(), nombre, numero },
  };

  const handleAdd = () => {
    dispatch(actionAdd);
    setData({ nombre: "", numero: "" });
  };

  return (
    <>
      <div className="container">
        <label className="mx-1 d-grid gap-2">
          Nombre:{" "}
          <input
            type="text"
            name="nombre"
            value={nombre}
            onChange={handleChange}
            className="form-control"
            autoComplete="off"
          />
        </label>
        <label className="mx-1 d-grid gap-2">
          Número:{" "}
          <input
            type="text"
            name="numero"
            value={numero}
            onChange={handleChange}
            className="form-control"
            autoComplete="off"
          />
        </label>
        <div className="mx-1 d-grid gap-2">
          <button onClick={handleAdd} className="btn btn-info mt-2">
            Agregar
          </button>
        </div>
      </div>
    </>
  );
};

export default FormularioAdd;
